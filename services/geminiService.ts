
import { AIPageContent } from "../types";

const apiPost = async (path: string, body: any) => {
  const res = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`API ${path} failed: ${res.status} ${errText}`);
  }
  return await res.json();
};

export const getMarketAnalysis = async (niche: string, city: string, state: string) => {
  try {
    const data = await apiPost('/api/gemini/getMarketAnalysis', { niche, city, state });
    return data;
  } catch (e) {
    console.error('Erro ao chamar API getMarketAnalysis:', e);
    return { 
      text: {
        demanda: 'Alta procura por serviços digitais na região.',
        concorrentes: ['Empresas tradicionais locais', 'Negócios sem presença online'],
        oportunidade: 'Domine o Google Maps em sua cidade antes da concorrência.',
        ticketMedio: 'Sob consulta'
      },
      sources: []
    };
  }
};

export const generateMockupContent = async (businessName: string, niche: string, type: 'site' | 'ecommerce' | 'system', city: string): Promise<AIPageContent> => {
  const data = await apiPost('/api/gemini/generateMockup', { businessName, niche, type, city });
  return data as AIPageContent;
};

export const updateContentWithChat = async (currentContent: AIPageContent, userRequest: string, locationContext: string): Promise<AIPageContent> => {
  const data = await apiPost('/api/gemini/updateContent', { currentContent, userRequest, locationContext });
  return data as AIPageContent;
};
