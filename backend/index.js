const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const app = require('./app');

const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI;

// Connect to MongoDB without process.exit()
if (mongoUri) {
  mongoose
    .connect(mongoUri)
    .then(() => console.log('✅ MongoDB connected successfully.'))
    .catch((err) => console.error('❌ MongoDB connection failed:', err.message));
}

// Export for Vercel Serverless
module.exports = app;