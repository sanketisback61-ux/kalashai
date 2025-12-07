import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { Configuration, OpenAIApi } from 'openai';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

const configuration = new Configuration({ apiKey: process.env.OPENAI_API_KEY });
const openai = new OpenAIApi(configuration);

app.post('/api/chat', async (req, res) =>{
  const { message, memory } = req.body;
  if(!message) return res.status(400).json({ error: 'message required' });

  try{
    const systemPrompt = `You are KalashAI, a helpful assistant. Use the memory below to keep context.\\nMemory:\\n${memory || 'None'}`;
    const resp = await openai.createChatCompletion({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: message }
      ],
      max_tokens: 600
    });

    const reply = resp.data.choices?.[0]?.message?.content ?? 'Sorry, no reply.';
    res.json({ reply });
  }catch(err){
    console.error(err);
    const msg = err?.response?.data || err.message || 'Server error';
    res.status(500).json({ error: JSON.stringify(msg) });
  }
});

// fallback to index.html for SPA
app.get('*', (req,res)=>{
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

const port = process.env.PORT || 3000;
app.listen(port, ()=> console.log('Server running on port', port));
