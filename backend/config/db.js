const mongoose = require('mongoose');

let isConnected = false;
let connectionPromise;

async function connectDB() {
  if (isConnected && mongoose.connection.readyState === 1) return;

  if (!connectionPromise) {
    const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI;
    connectionPromise = mongoose.connect(mongoUri)
      .then((db) => {
        isConnected = db.connections[0].readyState === 1;
        console.log('MongoDB Connected');
      })
      .catch((error) => {
        connectionPromise = undefined;
        isConnected = false;
        console.error('MongoDB connection error:', error.message);
        throw error;
      });
  }

  await connectionPromise;
}

module.exports = connectDB;