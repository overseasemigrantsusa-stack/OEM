const express = require('express');
const fs = require('fs');
const path = require('path');
const jwt = require('jsonwebtoken');
const JobApplication = require('../models/JobApplication');
const Admin = require('../models/Admin');
const bcrypt = require('bcryptjs');
const authenticateAdmin = require('../middleware/authenticateAdmin');

const router = express.Router();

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