# Ollama Node.js Test

A Node.js application for testing local Large Language Models (LLMs) through the Ollama API.

The project provides a simple REST API for sending prompts to an AI model and receiving generated responses. It is designed to explore local AI integration, model configuration, and the use of interchangeable AI providers.

## Features

- Integration with locally running Ollama models
- Custom model configuration using a Modelfile
- REST API for sending prompts and receiving AI responses
- Input validation and error handling
- Provider abstraction for switching between AI services
- Environment-based configuration
- Initial preparation for OpenAI API integration

## Project Structure

- `src/providers` — AI provider implementations and shared provider interface
- `src/routes` — Express API routes
- `src/config` — AI provider configuration
- `src/server.js` — Express application entry point
- `.env` — environment variables
- `.gitignore` — files excluded from version control

## Setup

Install dependencies:

```bash
npm install
```

Install and run [Ollama](https://ollama.com/).

Download the base model:

```bash
ollama pull qwen3:1.7b
```

Create the custom model:

```bash
ollama create mikhail-jr -f Modelfile
```

Make sure the Ollama service is running before starting the application.

Configure environment variables in `.env`.

## Development

Start the application in development mode with automatic restart:

```bash
npm run dev
```

Start the application in production mode:

```bash
npm start
```

Backend server:

`http://localhost:3000`

Health check:

`GET /health`

AI chat endpoint:

`POST /api/chat`

Example request:

```json
{
  "prompt": "Explain what Node.js is."
}
```

Example response:

```json
{
  "answer": "Node.js is a JavaScript runtime..."
}
```
Create .env based on .env.example and configure the database connection and required environment variable

## AI Providers

The application uses a provider abstraction to separate the API routes from the underlying AI service.

Currently supported:
- Ollama — local LLM inference

Implemented, not tested:
- OpenAI API — cloud-based model inference

The provider can be selected through environment configuration without changing the API routes.

## Testing

API requests can be tested using PowerShell, Postman, or another HTTP client.

Health check and input validation are implemented. Additional tests for provider responses and error handling can be added as the project develops.

## Stack

- JavaScript
- Node.js
- Express
- Ollama
- Qwen3 1.7B
- REST API
- dotenv
- npm
- OpenAI Node.js SDK
- Nodemon 