const OpenAI = require('openai');
const aiConfig = require('../config/ai-config');

async function generateAnswer(prompt) {
    if (!aiConfig.openai.apiKey) {
        throw new Error('OPENAI_API_KEY is not configured');
    }

    const openai = new OpenAI({
        apiKey: aiConfig.openai.apiKey
    });

    const response = await openai.chat.completions.create({
        model: aiConfig.openai.model,
        messages: [
            {
                role: 'user',
                content: prompt
            }
        ]
    });

    return response.choices[0].message.content;
}

module.exports = { generateAnswer };