import express from 'express';
import verifyToken from '../middleware/verifyToken.js';

const router = express.Router();

router.get('/dashboard', verifyToken, (req, res) => {
  res.render('ejs/dashboard.ejs', { username: req.user.username });
});

export default router;