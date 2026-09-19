const dns = require('dns');
try {
  dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);
} catch (e) {
  console.warn('Could not set custom DNS servers:', e.message);
}

const mongoose = require('mongoose');

mongoose.set('bufferCommands', false);

let isConnected = false;
let connectionPromise;

async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    isConnected = true;
    return;
  }

  if (!connectionPromise) {
    const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI;
    connectionPromise = mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
      socketTimeoutMS: 10000,
    });
  }

  try {
    const db = await connectionPromise;
    isConnected = db.connections[0].readyState === 1;
    if (!isConnected) throw new Error('MongoDB connection is not ready.');
    console.log('MongoDB Connected');
  } catch (error) {
    connectionPromise = undefined;
    isConnected = false;
    console.error('MongoDB connection error:', error.message);
    throw error;
  }
}

module.exports = connectDB;