import express from 'express';
import path from 'path';
import cookieParser from 'cookie-parser';
import { fileURLToPath } from 'url';

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use('/theme', (await import('./routes/theme.js')).default);
app.use('/auth', (await import('./routes/auth.js')).default);
app.use('/protected', (await import('./routes/protected.js')).default);

app.get('/', (req, res) => {
  res.render('pug/index.pug', { theme: req.cookies.theme || 'light' });
});

export default app;