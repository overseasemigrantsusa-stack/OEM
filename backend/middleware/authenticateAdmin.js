const jwt = require('jsonwebtoken');

function authenticateAdmin(req, res, next) {
  const authorization = req.headers.authorization || '';
  const token = authorization.startsWith('Bearer ') ? authorization.slice(7) : '';

  if (!token) {
    return res.status(401).json({ success: false, message: 'Authentication required.' });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    if (payload.type !== 'admin') {
      return res.status(401).json({ success: false, message: 'Invalid authentication.' });
    }
    req.admin = payload;
    return next();
  } catch {
    return res.status(401).json({ success: false, message: 'Authentication expired or invalid.' });
  }
}

module.exports = authenticateAdmin;