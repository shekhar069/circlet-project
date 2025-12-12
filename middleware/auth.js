const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'secret123';

module.exports = (req, res, next) => {
  const header = req.headers.authorization;
  if(!header) return res.status(401).json({ message: 'No token' });
  const parts = header.split(' ');
  if(parts.length !== 2) return res.status(401).json({ message: 'Token error' });
  const [scheme, token] = parts;
  if(!/^Bearer$/i.test(scheme)) return res.status(401).json({ message: 'Token malformed' });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Token invalid' });
  }
};
