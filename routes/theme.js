import express from 'express';
const router = express.Router();

router.post('/set', (req, res) => {
  const { theme } = req.body;
  res.cookie('theme', theme, { maxAge: 3600000 });
  res.redirect('/');
});

export default router;