import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateCharacterImage = async (
  characterName: string, 
  characterDescription: string
): Promise<string> => {
  try {
    // Prompt optimizado: énfasis en estilo artístico y fantasía lúdica de Kirby
    const prompt = `Fantasy book cover illustration in the legendary style of Josh Kirby (Discworld artist). 
    Subject: ${characterName}. 
    Character details: ${characterDescription}. 
    Art style characteristics: chaotic composition, vibrant surreal colors, highly detailed, slightly exaggerated anatomy, whimsical fantasy atmosphere, traditional oil painting look. 
    Avoid hyper-realism. Pure 80s/90s fantasy art magic.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: prompt,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    throw new Error("No se encontraron datos de imagen");
  } catch (error) {
    console.error("Error generating image:", error);
    throw error;
  }
};