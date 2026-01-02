import { NextApiRequest, NextApiResponse } from 'next';
import getProvider, { sendToGemini, sendToOpenAI } from '../../../lib/aiClient';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { message, history } = req.body || {};
  if (!message) return res.status(400).json({ error: 'Missing message' });

  const provider = getProvider();
  if (!provider) return res.status(500).json({ error: 'No AI provider configured' });

  try {
    if (provider === 'openai') {
      const msgs = [
        { role: 'system', content: 'Você é um assistente útil.' },
        ...(Array.isArray(history) ? history : []),
        { role: 'user', content: message }
      ];
      const reply = await sendToOpenAI(msgs as any);
      return res.status(200).json({ reply });
    }

    if (provider === 'gemini') {
      // For Gemini we send the history + current message as plain prompt
      const prompt = `${(Array.isArray(history) ? history.map((h: any) => `${h.role}: ${h.content}`).join('\n') : '')}\nUser: ${message}`;
      const reply = await sendToGemini(prompt);
      return res.status(200).json({ reply });
    }

    return res.status(500).json({ error: `Unknown provider: ${provider}` });
  } catch (e: any) {
    console.error('AI chat error:', e);
    return res.status(500).json({ error: e?.message || 'AI error' });
  }
}