const express = require('express');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const router = express.Router();
const JobApplication = require('../models/JobApplication');

const uploadDirectory = path.join(__dirname, '..', 'uploads', 'cvs');
const isVercel = Boolean(process.env.VERCEL);

if (!isVercel && !fs.existsSync(uploadDirectory)) {
  fs.mkdirSync(uploadDirectory, { recursive: true });
}

const upload = multer({
  storage: isVercel
    ? multer.memoryStorage()
    : multer.diskStorage({
        destination: uploadDirectory,
        filename: (req, file, callback) => callback(null, `${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_')}`),
      }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, callback) => {
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    callback(null, allowedTypes.includes(file.mimetype));
  },
});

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

router.post('/apply', upload.single('cv'), async (req, res) => {
  try {
    const { firstName, lastName, passportNumber, email, phone, position, experience, message } = req.body;
    if (!firstName || !lastName || !passportNumber || !email || !phone || !position || !experience || !req.file) {
      return res.status(400).json({ success: false, message: 'Please fill in all required fields and upload a PDF or Word CV.' });
    }

    if (!/^\S+@\S+\.\S+$/.test(email) || String(phone).trim().length < 7) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email and phone number.' });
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
          resumeUrl: req.file.path || '',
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
    console.error('Application submission error:', error.message);
    return res.status(500).json({ success: false, message: 'Server error. Please try again later.' });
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
    return res.json({ success: true, verified: true, data: application });
  } catch {
    return res.status(404).json({ success: false, message: 'Invalid registration or passport number.' });
  }
});

module.exports = router;
