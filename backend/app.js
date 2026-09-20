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
  // Serve static files (JS, CSS, images, etc.)
  app.use(express.static(clientBuildPath, { index: false }));
}

// SPA fallback: all non-API GET requests → index.html
// This MUST be outside the if-block so it always runs
app.use((req, res, next) => {
  if (req.method === 'GET' && !req.path.startsWith('/api')) {
    const indexPath = path.join(clientBuildPath, 'index.html');
    if (fs.existsSync(indexPath)) {
      return res.sendFile(indexPath);
    }
    // client_build missing — friendly error instead of 500
    return res.status(503).send(`
      <!DOCTYPE html><html><head><title>503</title></head>
      <body style="font-family:sans-serif;text-align:center;padding:60px">
        <h1>Service Unavailable</h1>
        <p>Frontend build not found. Please redeploy.</p>
      </body></html>
    `);
  }
  next();
});

// Catch-all 404 for unmatched API routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found.' });
});

module.exports = app;