import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'starbucks-super-secret-key-change-in-prod-2026';

export const auth = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token provided' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
};
