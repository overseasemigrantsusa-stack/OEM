const express = require('express');
const multer = require('multer');
const router = express.Router();
const JobApplication = require('../models/JobApplication');
const { uploadToSupabase } = require('../config/supabase');

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 4 * 1024 * 1024 },
  fileFilter: (req, file, callback) => {
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    callback(null, allowedTypes.includes(file.mimetype));
  },
});

const handleUpload = (req, res, next) => {
  upload.single('cv')(req, res, (error) => {
    if (error) return res.status(500).json({ success: false, error: error.message });
    return next();
  });
};

async function createRegistrationNumber() {
  const year = new Date().getFullYear();
  const pattern = new RegExp(`^OEM-\\d{4}-${year}$`);
  const latest = await JobApplication.findOne({ registrationNumber: pattern })
    .sort({ registrationNumber: -1 })
    .select('registrationNumber')
    .lean();
  const latestSequence = latest ? Number(latest.registrationNumber.split('-')[1]) : 0;
  const nextSequence = latestSequence + 1;

  if (nextSequence > 9999) throw new Error('Registration number limit reached');
  return `OEM-${String(nextSequence).padStart(4, '0')}-${year}`;
}

router.post(['/apply', '/apply/'], handleUpload, async (req, res) => {
  try {
    const { firstName, lastName, passportNumber, email, phone, position, experience, message } = req.body;
    if (!firstName || !lastName || !passportNumber || !email || !phone || !position || !experience || !req.file) {
      return res.status(400).json({ success: false, message: 'Please fill in all required fields and upload a PDF or Word CV.' });
    }

    if (!/^\S+@\S+\.\S+$/.test(email) || String(phone).trim().length < 7) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email and phone number.' });
    }

    // Upload CV to Supabase Storage Bucket [uploads]
    let resumeUrl = '';
    let resumeData = undefined;
    try {
      const uploadResult = await uploadToSupabase(req.file.buffer, req.file.originalname, req.file.mimetype);
      resumeUrl = uploadResult.publicUrl;
    } catch (uploadErr) {
      console.warn('Supabase upload warning, falling back to buffer:', uploadErr.message);
      resumeData = req.file.buffer;
    }

    let application;
    for (let attempt = 0; attempt < 5 && !application; attempt += 1) {
      try {
        application = await JobApplication.create({
          registrationNumber: await createRegistrationNumber(),
          firstName,
          lastName,
          passportNumber: String(passportNumber).trim().toUpperCase(),
          email,
          phone,
          position,
          experience,
          message,
          resumeUrl,
          resumeData,
          resumeName: req.file.originalname,
          resumeMimeType: req.file.mimetype,
        });
      } catch (error) {
        if (error.code !== 11000 || !error.keyPattern?.registrationNumber) {
          if (error.code === 11000 && error.keyPattern?.passportNumber) {
            return res.status(409).json({ success: false, message: 'An application with this passport number already exists.' });
          }
          throw error;
        }
      }
    }

    if (!application) throw new Error('Unable to create a unique registration number');
    return res.status(201).json({
      success: true,
      message: 'Your application has been submitted successfully.',
      data: {
        id: application._id,
        registrationNumber: application.registrationNumber,
        name: `${firstName} ${lastName}`,
        position,
        submittedAt: application.createdAt,
      },
    });
  } catch (error) {
    console.error('Submit Error:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
});

router.get('/verify', async (req, res) => {
  try {
    const registrationNumber = String(req.query.registrationNumber || '').trim().toUpperCase();
    const passportNumber = String(req.query.passportNumber || '').trim().toUpperCase();
    const lookup = registrationNumber ? { registrationNumber } : passportNumber ? { passportNumber } : null;
    if (!lookup) return res.status(400).json({ success: false, message: 'Please provide a registration or passport number.' });
    const application = await JobApplication.findOne(lookup).select('registrationNumber passportNumber firstName lastName position status createdAt');
    if (!application) return res.status(404).json({ success: false, message: 'Invalid registration or passport number.' });
    const data = application.toObject();
    if (!data.passportNumber || data.passportNumber.startsWith('NA-')) {
      data.passportNumber = 'Not Available';
    }
    return res.json({ success: true, verified: true, data });
  } catch {
    return res.status(404).json({ success: false, message: 'Invalid registration or passport number.' });
  }
});

module.exports = router;
