const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // Must have Authorization header
  if (!authHeader) {
    return res.status(401).json({ message: 'Missing Authorization header' });
  }

  // Must be: Bearer <token>
  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    return res.status(401).json({ message: 'Bad Authorization header format' });
  }

  const token = parts[1];

  try {
    const decoded = jwt.verify(token, 'dev_secret_key');
    req.user = decoded; // optional
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};