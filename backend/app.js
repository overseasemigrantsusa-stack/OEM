const express = require('express');
const cors = require('cors');

const careersRouter = require('./routes/careers');
const adminRouter = require('./routes/admin');

const app = express();
app.use(cors({ origin: '*', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/careers', careersRouter);
app.use('/api/admin', adminRouter);

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Oregon Engineering & Manufacturing API is running.' });
});

module.exports = app;