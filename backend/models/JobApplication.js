const mongoose = require('mongoose');

const jobApplicationSchema = new mongoose.Schema(
  {
    registrationNumber: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },
    passportNumber: {
      type: String,
      required: [true, 'Passport number is required'],
      unique: true,
      sparse: true,
      index: true,
      trim: true,
      uppercase: true,
    },
    firstName: {
      type: String,
      required: [true, 'First name is required'],
      trim: true,
    },
    lastName: {
      type: String,
      required: [true, 'Last name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    position: {
      type: String,
      required: [true, 'Position applied for is required'],
      trim: true,
    },
    experience: {
      type: String,
      required: [true, 'Years of experience is required'],
    },
    message: {
      type: String,
      trim: true,
    },
    resumeUrl: {
      type: String,
      default: '',
    },
    resumeData: {
      type: Buffer,
      select: false,
    },
    resumeName: {
      type: String,
      default: '',
    },
    resumeMimeType: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['pending', 'reviewed', 'accepted', 'rejected'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('JobApplication', jobApplicationSchema);
