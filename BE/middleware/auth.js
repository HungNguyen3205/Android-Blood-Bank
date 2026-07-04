const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'blood_bank_super_secret_key';

const authUser = (req, res, next) => {
  const token = req.headers['authorization'] || req.headers['token'];
  if (!token) {
    return res.status(401).json({ status: false, message: 'Access denied. No token provided.' });
  }

  try {
    const cleanToken = token.startsWith('Bearer ') ? token.slice(7) : token;
    const decoded = jwt.verify(cleanToken, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (ex) {
    res.status(400).json({ status: false, message: 'Invalid token.' });
  }
};

const authAdmin = (req, res, next) => {
  const token = req.headers['authorization'] || req.headers['token'];
  if (!token) {
    return res.status(401).json({ status: false, message: 'Access denied. No token provided.' });
  }

  try {
    const cleanToken = token.startsWith('Bearer ') ? token.slice(7) : token;
    const decoded = jwt.verify(cleanToken, JWT_SECRET);
    if (decoded.role !== 'admin') {
      return res.status(403).json({ status: false, message: 'Access denied. Admins only.' });
    }
    req.admin = decoded;
    next();
  } catch (ex) {
    res.status(400).json({ status: false, message: 'Invalid token.' });
  }
};

module.exports = { authUser, authAdmin, JWT_SECRET };
