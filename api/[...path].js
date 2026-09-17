const mongoose = require('mongoose');
const app = require('../backend/app');

let connectionPromise;

function connectToDatabase() {
  if (mongoose.connection.readyState === 1) return Promise.resolve();
  if (!connectionPromise) {
    const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI;
    connectionPromise = mongoose.connect(mongoUri).catch((error) => {
      connectionPromise = undefined;
      throw error;
    });
  }
  return connectionPromise;
}

module.exports = async (req, res) => {
  try {
    await connectToDatabase();
    return app(req, res);
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    return res.status(503).json({ success: false, message: 'Database unavailable.' });
  }
};