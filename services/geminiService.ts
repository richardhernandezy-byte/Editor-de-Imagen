
import { GoogleGenAI, Modality } from "@google/genai";
import type { GenerativePart } from '../types';

if (!process.env.API_KEY) {
  throw new Error("La variable de entorno API_KEY no está configurada.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const editImageWithGemini = async (
  imageParts: GenerativePart[],
  prompt: string
): Promise<{ newImageBase64: string | null; newText: string | null }> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: [ 
        ...imageParts,
        { text: prompt },
      ],
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    let newImageBase64: string | null = null;
    let newText: string | null = null;

    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          newImageBase64 = part.inlineData.data;
        } else if (part.text) {
          newText = part.text;
        }
      }
    }

    if (!newImageBase64) {
      let errorMessage = "La respuesta de la API no contenía una parte de imagen.";
      if (newText) {
        errorMessage += ` La IA respondió: "${newText}"`;
      }
      throw new Error(errorMessage);
    }

    return { newImageBase64, newText };

  } catch (error) {
    console.error("Error llamando a la API de Gemini:", error);
    const detail = error instanceof Error ? error.message : "Ocurrió un error inesperado.";
    throw new Error(`No se pudo procesar la imagen con la IA. ${detail}`);
  }
};
