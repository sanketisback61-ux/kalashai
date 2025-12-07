
# KalashAI

This is a full-stack demo of KalashAI — a futuristic chat UI with local memory and a small Node.js/Express server that proxies requests to OpenAI.

## Quick start (local)

1. Install dependencies:
   ```bash
   cd server
   npm install
   ```

2. Create .env file from .env.example and add your OpenAI API key:
   ```bash
   cp .env.example .env
   # then edit .env and set OPENAI_API_KEY
   ```

3. Run server:
   ```bash
   npm run dev
   # or
   npm start
   ```

4. Open http://localhost:3000 in your browser.

## Deployment

You can deploy to services like Render, Railway, or Vercel. Ensure environment variable `OPENAI_API_KEY` is set in the hosting service.

## Security notes

- Keep the OpenAI API key on the server only — never embed it in frontend code.
- Consider rate-limiting and authentication for production.
