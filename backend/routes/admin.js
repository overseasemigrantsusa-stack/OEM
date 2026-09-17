const express = require('express');
const fs = require('fs');
const path = require('path');
const jwt = require('jsonwebtoken');
const JobApplication = require('../models/JobApplication');
const authenticateAdmin = require('../middleware/authenticateAdmin');

const router = express.Router();

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const validEmail = String(email || '').trim().toLowerCase() === String(process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const validPassword = password === process.env.ADMIN_PASSWORD;

  if (!validEmail || !validPassword) {
    return res.status(401).json({ success: false, message: 'Incorrect email or password.' });
  }

  const token = jwt.sign({ type: 'admin', email: process.env.ADMIN_EMAIL }, process.env.JWT_SECRET, { expiresIn: '8h' });
  return res.json({ success: true, token, expiresIn: 8 * 60 * 60 });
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
    delete data.resumeUrl;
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

    if (application.resumeData?.length) {
      res.type(application.resumeMimeType || 'application/octet-stream');
      res.set('Content-Disposition', `${req.query.view === '1' ? 'inline' : 'attachment'}; filename="${application.resumeName || 'applicant-cv'}"`);
      return res.send(application.resumeData);
    }

    if (!application.resumeUrl) return res.status(404).json({ success: false, message: 'CV not found.' });
    const filePath = path.resolve(application.resumeUrl);
    if (!fs.existsSync(filePath)) return res.status(404).json({ success: false, message: 'CV not found.' });
    if (req.query.view === '1') {
      res.type(path.extname(filePath));
      return res.sendFile(filePath);
    }
    return res.download(filePath, path.basename(filePath));
  } catch {
    return res.status(404).json({ success: false, message: 'CV not found.' });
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

module.exports = router;