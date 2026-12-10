
const express = require('express');
const { askAI } = require('../providers/ai-provider');

const router = express.Router();

// Обработка вопросов к AI
router.post('/', async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
            return res.status(400).json({
                error: 'Необходимо передать текст вопроса'
            });
        }

        const answer = await askAI(prompt);

        res.json({
            answer
        });

    } catch (error) {
        console.error('AI request error:', error);

        res.status(500).json({
            error: 'Не удалось получить ответ от AI'
        });
    }
});

module.exports = router;
