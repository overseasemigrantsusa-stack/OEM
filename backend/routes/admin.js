const express = require('express');
const fs = require('fs');
const path = require('path');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const JobApplication = require('../models/JobApplication');
const Admin = require('../models/Admin');
const bcrypt = require('bcryptjs');
const authenticateAdmin = require('../middleware/authenticateAdmin');
const { uploadToSupabase } = require('../config/supabase');

const router = express.Router();

const adminUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 4 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    cb(null, allowed.includes(file.mimetype));
  },
});

const handleAdminUpload = (req, res, next) => {
  adminUpload.single('cv')(req, res, (err) => {
    if (err) return res.status(400).json({ success: false, message: err.message });
    return next();
  });
};

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const inputEmail = String(email || '').trim().toLowerCase();

    let admin = await Admin.findOne();

    if (!admin) {
      const envEmail = String(process.env.ADMIN_EMAIL || '').trim().toLowerCase();
      const envPassword = process.env.ADMIN_PASSWORD;
      
      if (inputEmail === envEmail && password === envPassword) {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(envPassword, salt);
        admin = new Admin({ email: envEmail, password: hashedPassword });
        await admin.save();
      } else {
        return res.status(401).json({ success: false, message: 'Incorrect email or password.' });
      }
    } else {
      if (admin.email !== inputEmail) {
        return res.status(401).json({ success: false, message: 'Incorrect email or password.' });
      }
      const isMatch = await bcrypt.compare(password, admin.password);
      if (!isMatch) {
        return res.status(401).json({ success: false, message: 'Incorrect email or password.' });
      }
    }

    const token = jwt.sign({ type: 'admin', email: admin.email, id: admin._id }, process.env.JWT_SECRET, { expiresIn: '8h' });
    return res.json({ success: true, token, expiresIn: 8 * 60 * 60 });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ success: false, message: 'Server error during login.' });
  }
});

router.get('/session', authenticateAdmin, (req, res) => {
  res.json({ success: true, admin: { email: req.admin.email } });
});

router.get('/stats', authenticateAdmin, async (req, res) => {
  try {
    const recentSince = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const [total, recent] = await Promise.all([
      JobApplication.countDocuments(),
      JobApplication.countDocuments({ createdAt: { $gte: recentSince } }),
    ]);
    res.json({ success: true, data: { total, recent } });
  } catch {
    res.status(500).json({ success: false, message: 'Unable to load dashboard statistics.' });
  }
});

router.get('/applications', authenticateAdmin, async (req, res) => {
  try {
    const search = String(req.query.search || '').trim();
    const query = search
      ? {
          $or: [
            { registrationNumber: { $regex: search, $options: 'i' } },
            { firstName: { $regex: search, $options: 'i' } },
            { lastName: { $regex: search, $options: 'i' } },
            { passportNumber: { $regex: search, $options: 'i' } },
            { email: { $regex: search, $options: 'i' } },
          ],
        }
      : {};
    const records = await JobApplication.find(query).sort({ createdAt: -1 }).select('-__v');
    const applications = records.map((application) => {
      const data = application.toObject();
      data.hasCv = Boolean(data.resumeUrl || data.resumeName);
      delete data.resumeUrl;
      return data;
    });
    res.json({ success: true, count: applications.length, data: applications });
  } catch {
    res.status(500).json({ success: false, message: 'Unable to load applications.' });
  }
});

router.get('/applications/:id', authenticateAdmin, async (req, res) => {
  try {
    const application = await JobApplication.findById(req.params.id).select('-__v');
    if (!application) return res.status(404).json({ success: false, message: 'Application not found.' });
    const data = application.toObject();
    data.hasCv = Boolean(application.resumeUrl || application.resumeName);
    res.json({ success: true, data });
  } catch {
    res.status(404).json({ success: false, message: 'Application not found.' });
  }
});

router.get('/applications/:id/cv', authenticateAdmin, async (req, res) => {
  try {
    const application = await JobApplication.findById(req.params.id).select('+resumeData resumeName resumeMimeType resumeUrl');
    if (!application) return res.status(404).json({ success: false, message: 'CV not found.' });

    // 1. If stored on Supabase (or external URL)
    if (application.resumeUrl && application.resumeUrl.startsWith('http')) {
      try {
        const fileResponse = await fetch(application.resumeUrl);
        if (fileResponse.ok) {
          const buffer = Buffer.from(await fileResponse.arrayBuffer());
          res.type(application.resumeMimeType || 'application/pdf');
          res.set('Content-Disposition', `${req.query.view === '1' ? 'inline' : 'attachment'}; filename="${application.resumeName || 'applicant-cv'}"`);
          return res.send(buffer);
        }
      } catch (fetchErr) {
        console.error('Error proxying Supabase file, redirecting:', fetchErr.message);
        return res.redirect(application.resumeUrl);
      }
    }

    // 2. Legacy MongoDB buffer storage
    if (application.resumeData?.length) {
      res.type(application.resumeMimeType || 'application/octet-stream');
      res.set('Content-Disposition', `${req.query.view === '1' ? 'inline' : 'attachment'}; filename="${application.resumeName || 'applicant-cv'}"`);
      return res.send(application.resumeData);
    }

    // 3. Local filesystem fallback
    if (application.resumeUrl) {
      const filePath = path.resolve(application.resumeUrl);
      if (fs.existsSync(filePath)) {
        if (req.query.view === '1') {
          res.type(path.extname(filePath));
          return res.sendFile(filePath);
        }
        return res.download(filePath, path.basename(filePath));
      }
    }

    return res.status(404).json({ success: false, message: 'CV not found.' });
  } catch (err) {
    console.error('CV endpoint error:', err);
    return res.status(404).json({ success: false, message: 'CV not found.' });
  }
});

async function createAdminRegistrationNumber() {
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

router.post('/applications', authenticateAdmin, handleAdminUpload, async (req, res) => {
  try {
    const NA = 'Not Available';
    const { firstName, lastName, passportNumber, email, phone, position, experience, message } = req.body;

    const passportRaw = passportNumber ? String(passportNumber).trim().toUpperCase() : null;

    // Upload CV to Supabase Storage Bucket [uploads]
    let resumeUrl = '';
    let resumeData = undefined;
    if (req.file) {
      try {
        const uploadResult = await uploadToSupabase(req.file.buffer, req.file.originalname, req.file.mimetype);
        resumeUrl = uploadResult.publicUrl;
      } catch (uploadErr) {
        console.warn('Admin Supabase upload warning, falling back to buffer:', uploadErr.message);
        resumeData = req.file.buffer;
      }
    }

    let application;
    for (let attempt = 0; attempt < 5 && !application; attempt += 1) {
      try {
        application = await JobApplication.create({
          registrationNumber: await createAdminRegistrationNumber(),
          firstName: firstName ? String(firstName).trim() : NA,
          lastName: lastName ? String(lastName).trim() : NA,
          passportNumber: passportRaw || `NA-${Date.now()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
          email: email ? String(email).trim().toLowerCase() : NA,
          phone: phone ? String(phone).trim() : NA,
          position: position ? String(position).trim() : NA,
          experience: experience ? String(experience).trim() : NA,
          message: message ? String(message).trim() : '',
          resumeUrl,
          resumeData,
          resumeName: req.file ? req.file.originalname : '',
          resumeMimeType: req.file ? req.file.mimetype : '',
        });
      } catch (error) {
        if (error.code !== 11000 || !error.keyPattern?.registrationNumber) throw error;
      }
    }

    if (!application) throw new Error('Unable to create a unique registration number');
    return res.status(201).json({ success: true, message: 'Application created successfully.', data: application });
  } catch (error) {
    console.error('Admin create application error:', error);
    return res.status(500).json({ success: false, message: 'Unable to create application.' });
  }
});

router.patch('/applications/:id', authenticateAdmin, async (req, res) => {
  try {
    const allowedFields = ['firstName', 'lastName', 'passportNumber', 'email', 'phone', 'position', 'experience', 'message', 'status'];
    const updates = Object.fromEntries(Object.entries(req.body).filter(([field]) => allowedFields.includes(field)));
    if (updates.passportNumber) updates.passportNumber = String(updates.passportNumber).trim().toUpperCase();
    const application = await JobApplication.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true }).select('-__v -resumeUrl');
    if (!application) return res.status(404).json({ success: false, message: 'Application not found.' });
    res.json({ success: true, data: { ...application.toObject(), hasCv: Boolean(application.resumeUrl || application.resumeName) } });
  } catch {
    res.status(400).json({ success: false, message: 'Unable to update application.' });
  }
});

router.delete('/applications/:id', authenticateAdmin, async (req, res) => {
  try {
    const application = await JobApplication.findById(req.params.id).select('resumeUrl');
    if (!application) return res.status(404).json({ success: false, message: 'Application not found.' });
    if (application.resumeUrl && fs.existsSync(path.resolve(application.resumeUrl))) fs.unlinkSync(path.resolve(application.resumeUrl));
    await JobApplication.deleteOne({ _id: req.params.id });
    res.json({ success: true, message: 'Application deleted successfully.' });
  } catch {
    res.status(500).json({ success: false, message: 'Unable to delete application.' });
  }
});

router.put('/credentials', authenticateAdmin, async (req, res) => {
  try {
    const { newEmail, currentPassword, newPassword } = req.body;
    
    const admin = await Admin.findOne({ email: req.admin.email });
    if (!admin) {
      return res.status(404).json({ success: false, message: 'Admin not found.' });
    }

    const isMatch = await bcrypt.compare(currentPassword, admin.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Incorrect current password.' });
    }

    if (newEmail) {
      admin.email = String(newEmail).trim().toLowerCase();
    }
    if (newPassword) {
      const salt = await bcrypt.genSalt(10);
      admin.password = await bcrypt.hash(newPassword, salt);
    }

    await admin.save();
    res.json({ success: true, message: 'Credentials updated successfully.' });
  } catch (error) {
    console.error('Credentials update error:', error);
    res.status(500).json({ success: false, message: 'Unable to update credentials.' });
  }
});

module.exports = router;