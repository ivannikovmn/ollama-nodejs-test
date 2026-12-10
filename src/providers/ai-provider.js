
const aiConfig = require('../config/ai-config');

const { generateAnswer: generateOllamaAnswer } = require('./ollama-provider');
const { generateAnswer: generateOpenAIAnswer } = require('./openai-provider');

async function askAI(prompt) {
    switch (aiConfig.provider) {
        case 'ollama':
            return await generateOllamaAnswer(prompt);

        case 'openai':
            return await generateOpenAIAnswer(prompt);

        default:
            throw new Error(`Unsupported AI provider: ${aiConfig.provider}`);
    }
}

module.exports = { askAI };
