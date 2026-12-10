
require('dotenv').config();

const express = require('express');
const chatRouter = require('./routes/chat');

const app = express();
const PORT = 3000;

// Middleware для обработки JSON
app.use(express.json());

// Проверка работы сервера
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        message: 'Node.js server is running'
    });
});

// Подключение маршрутов AI
app.use('/api/chat', chatRouter);

// Запуск сервера
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

