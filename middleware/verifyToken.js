import jwt from 'jsonwebtoken';

const SECRET = 'mySecretKey';

export default function verifyToken(req, res, next) {
  const token = req.cookies.token;
  if (!token) return res.status(401).send('Токен відсутній');

  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(403).send('Невірний токен');
  }
}