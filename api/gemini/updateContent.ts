import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const cleanJsonResponse = (text: string) => {
  return text.replace(/```json\n?|```/g, '').trim();
};

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { currentContent, userRequest, locationContext } = req.body || {};
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `O usuário está em ${locationContext}. \n    CONTEÚDO ATUAL: ${JSON.stringify(currentContent)}. \n    PEDIDO: \"${userRequest}\". \n    Retorne o JSON atualizado.`,
      config: { responseMimeType: 'application/json' }
    });
    const cleanedText = cleanJsonResponse(response.text || '{}');
    return res.status(200).json(JSON.parse(cleanedText));
  } catch (e) {
    console.error('Erro ao atualizar conteúdo (API):', e);
    return res.status(500).json({ error: 'Erro interno ao atualizar conteúdo' });
  }
}
