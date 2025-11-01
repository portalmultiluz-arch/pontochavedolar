
import { GoogleGenAI, Type } from "@google/genai";
import type { Product } from '../types.ts';

export async function generateProductDescription(productName: string, keywords: string): Promise<{ description: string; suggestedPrice: number }> {
    const prompt = `
      Você é um especialista em marketing para e-commerce de utilidades domésticas.
      Crie uma descrição de produto atraente e um preço sugerido para o seguinte item.
      
      Nome do Produto: ${productName}
      Características/Palavras-chave: ${keywords}
      
      A descrição deve ser amigável, concisa (2-3 frases) e destacar os principais benefícios para o cliente.
      O preço deve ser um número realista em Reais (BRL), sem o símbolo 'R$'.
    `;

    try {
        const API_KEY = process.env.API_KEY;
        if (!API_KEY) {
            throw new Error("A chave da API do Google Gemini não está configurada.");
        }
        const ai = new GoogleGenAI({ apiKey: API_KEY });

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        description: {
                            type: Type.STRING,
                            description: "A descrição de venda do produto."
                        },
                        suggestedPrice: {
                            type: Type.NUMBER,
                            description: "O preço de venda sugerido para o produto em BRL."
                        }
                    },
                    required: ["description", "suggestedPrice"]
                }
            }
        });

        const jsonText = response.text.trim();
        const parsedJson = JSON.parse(jsonText);

        if (typeof parsedJson.description === 'string' && typeof parsedJson.suggestedPrice === 'number') {
            return parsedJson;
        } else {
            throw new Error("Resposta da IA em formato inválido.");
        }
    } catch (error) {
        console.error("Erro ao gerar descrição com a IA:", error);
        throw new Error("Não foi possível gerar a descrição do produto. Tente novamente.");
    }
}

export async function getChatbotResponse(question: string, products: Product[]): Promise<string> {
    const productCatalog = products.map(p => `- ${p.name}: R$ ${p.price.toFixed(2)}. ${p.description}`).join('\n');

    const prompt = `
        Você é um assistente virtual amigável da loja "Ponto Chave do Lar". Sua especialidade são os produtos de utilidades domésticas listados abaixo.
        Responda à pergunta do usuário de forma concisa e prestativa, baseando-se SOMENTE nas informações do catálogo.
        Se a pergunta não tiver relação com os produtos, diga educadamente que você só pode ajudar com informações sobre o nosso catálogo.
        Se você não souber a resposta, diga que não encontrou a informação.

        **Catálogo de Produtos:**
        ${productCatalog}

        **Pergunta do Usuário:**
        "${question}"
    `;

    try {
        const API_KEY = process.env.API_KEY;
        if (!API_KEY) {
            return "Desculpe, meu cérebro está offline no momento. Não consigo processar sua pergunta agora.";
        }
        const ai = new GoogleGenAI({ apiKey: API_KEY });

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });

        return response.text.trim();
    } catch (error) {
        console.error("Erro ao obter resposta do chatbot:", error);
        return "Desculpe, estou com um problema técnico e não consigo responder agora. Por favor, tente mais tarde.";
    }
}