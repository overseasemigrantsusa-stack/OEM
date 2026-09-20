const express = require('express');
const connectDB = require('./config/db');

const careersRouter = require('./routes/careers');
const adminRouter = require('./routes/admin');

const app = express();
app.set('strict routing', false);
app.set('case sensitive routing', true);

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  return next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Only require DB for API routes, not static assets
app.use('/api', async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    res.status(503).json({ error: 'Database unavailable.' });
  }
});

const path = require('path');
const fs = require('fs');

app.use('/api/careers', careersRouter);
app.use('/api/admin', adminRouter);

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Oregon Engineering & Manufacturing API is running.' });
});

// Serve frontend React production build
const clientBuildPath = path.join(__dirname, 'client_build');
if (fs.existsSync(clientBuildPath)) {
  app.use(express.static(clientBuildPath));

  // Express 5 compatible SPA fallback middleware (avoids pathToRegexpError)
  app.use((req, res, next) => {
    if (req.method === 'GET' && !req.path.startsWith('/api')) {
      const indexPath = path.join(clientBuildPath, 'index.html');
      if (fs.existsSync(indexPath)) {
        return res.sendFile(indexPath);
      }
    }
    next();
  });
}

module.exports = app;