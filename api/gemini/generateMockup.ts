import { GoogleGenAI, Type } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const cleanJsonResponse = (text: string) => {
  return text.replace(/```json\n?|```/g, '').trim();
};

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { businessName, niche, type, city } = req.body || {};
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Gere conteúdo para um ${type} da empresa "${businessName}" em ${city}. Nicho: ${niche}.\n    Inclua um \"Estratégia de Sucesso\" com 3 passos específicos para dominar o mercado local.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            headline: { type: Type.STRING },
            subheadline: { type: Type.STRING },
            primaryColor: { type: Type.STRING },
            secondaryColor: { type: Type.STRING },
            heroImagePrompt: { type: Type.STRING },
            modules: { type: Type.ARRAY, items: { type: Type.STRING } },
            strategy: { type: Type.ARRAY, items: { type: Type.STRING }, description: '3 passos para o sucesso local' },
            dashboardStats: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: { label: { type: Type.STRING }, value: { type: Type.STRING }, trend: { type: Type.STRING } }
              }
            }
          },
          required: ['title', 'headline', 'subheadline', 'strategy']
        }
      }
    });

    const cleanedText = cleanJsonResponse(response.text || '{}');
    const content = JSON.parse(cleanedText);

    // Gerar imagem usando outro request
    try {
      const imgResp = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: [{ text: `A professional commercial photograph of ${content.heroImagePrompt || niche} in ${city}. Premium aesthetics, cinematic lighting, 4k.` }],
      });
      for (const part of imgResp.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          content.heroImage = `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    } catch (e) {
      console.error('Erro ao gerar imagem:', e);
      content.heroImage = undefined;
    }

    return res.status(200).json(content);
  } catch (e) {
    console.error('Erro no generateMockup:', e);
    return res.status(500).json({ error: 'Erro interno ao gerar mockup' });
  }
}
