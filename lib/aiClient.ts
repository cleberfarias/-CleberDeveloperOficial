import OpenAI from 'openai';
import { GoogleGenAI } from '@google/genai';

const getProvider = () => {
  if (process.env.AI_PROVIDER) return process.env.AI_PROVIDER;
  if (process.env.GEMINI_API_KEY) return 'gemini';
  if (process.env.OPENAI_API_KEY) return 'openai';
  return null;
};

export const sendToOpenAI = async (messages: Array<{ role: string; content: string }>) => {
  const key = process.env.OPENAI_API_KEY;
  if (!key) throw new Error('OPENAI_API_KEY not set');
  const client = new OpenAI({ apiKey: key });
  const response = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages,
    max_tokens: 512,
  } as any);
  const content = response.choices?.[0]?.message?.content || '';
  return content;
};

export const sendToGemini = async (prompt: string) => {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error('GEMINI_API_KEY not set');
  const ai = new GoogleGenAI({ apiKey: key });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: { responseMimeType: 'text/plain' }
  } as any);
  return response.text || (response.candidates?.[0]?.content?.text ?? '');
};

export default getProvider;