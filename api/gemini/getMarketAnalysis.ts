import { GoogleGenAI, Type } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const cleanJsonResponse = (text: string) => {
  return text.replace(/```json\n?|```/g, '').trim();
};

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { niche, city, state } = req.body || {};
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analise o mercado de ${niche} em ${city}, ${state}. \n      Responda EXCLUSIVAMENTE em formato JSON com estes campos:{\n        \"demanda\": \"texto curto\",\n        \"concorrentes\": [\"nome 1\", \"nome 2\"],\n        \"oportunidade\": \"texto curto\",\n        \"ticketMedio\": \"R$ valor\"\n      }\n      Foque na realidade local desta cidade específica.`,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: 'application/json'
      }
    });

    const cleanedText = cleanJsonResponse(response.text || '{}');
    const analysis = JSON.parse(cleanedText);

    if (analysis.concorrentes && !Array.isArray(analysis.concorrentes)) {
      analysis.concorrentes = [String(analysis.concorrentes)];
    }

    return res.status(200).json({ text: analysis, sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || [] });
  } catch (e) {
    console.error('Erro na análise de mercado (API):', e);
    return res.status(500).json({ error: 'Erro interno na análise de mercado' });
  }
}
