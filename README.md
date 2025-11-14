📘 README.md (структура)
# Express Auth App

## Опис

Сервер на Express.js з підтримкою:
- Статичних файлів (favicon, CSS)
- Cookies для збереження теми оформлення
- JWT для авторизації користувачів

## Встановлення

npm install express pug ejs cookie-parser jsonwebtoken
npm start

## Структура
```
express-auth-app/
├── public/
│   ├── favicon.ico
│   └── styles.css
├── views/
│   ├── pug/
│   │   └── index.pug
│   ├── ejs/
│   │   └── dashboard.ejs
├── routes/
│   ├── theme.js
│   ├── auth.js
│   └── protected.js
├── middleware/
│   └── verifyToken.js
├── app.js
├── server.js
├── package.json
├── .gitignore
└── README.md
```

## 📍 Головна сторінка
- GET /
- Рендерить PUG-шаблон головної сторінки
- Відображає поточну тему оформлення з cookies (light або dark)
- Містить форму для вибору теми

## 🎨 Робота з темою (Cookies)
- POST /theme/set
- Зберігає вибрану тему оформлення в cookie theme
- Перенаправляє назад на головну сторінку

## 🔐 Авторизація (JWT)
- POST /auth/register
- Реєструє нового користувача (можна розширити логікою з базою)
- Повертає повідомлення про успішну реєстрацію
- POST /auth/login
- Приймає ім’я користувача
- Генерує JWT-токен з payload { username }
- Зберігає токен у cookie token з параметром httpOnly: true
- Повертає повідомлення про успішний логін

## 🔒 Захищені маршрути (JWT + EJS)
- GET /protected/dashboard
- Перевіряє JWT-токен через middleware verifyToken
- Якщо токен валідний — рендерить EJS-шаблон з ім’ям користувача
- Якщо токен недійсний або відсутній — повертає 401 або 403

## 🖼 Статичні файли
- /favicon.ico
- Віддається автоматично через express.static(...)
- Підключається у всіх шаблонах через:
<link rel="icon" href="/favicon.ico">
- /styles.css
- Стилізує всі сторінки (PUG та EJS)



Технології
- Node.js
- Express.js
- PUG / EJS
- cookie-parser
- jsonwebtoken
