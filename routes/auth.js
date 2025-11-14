import express from 'express';
import jwt from 'jsonwebtoken';

const router = express.Router();
const SECRET = 'mySecretKey';

router.post('/login', (req, res) => {
  const { username } = req.body;
  const token = jwt.sign({ username }, SECRET, { expiresIn: '1h' });
  res.cookie('token', token, { httpOnly: true });
  res.send('Логін успішний');
});

router.post('/register', (req, res) => {
  // Можна додати логіку збереження користувача
  res.send('Реєстрація успішна');
});

export default router;