
import type { GenerativePart } from '../types';

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      // Devuelve solo la parte Base64, sin el prefijo "data:..."
      resolve((reader.result as string).split(',')[1]);
    };
    reader.onerror = (error) => reject(error);
  });
}

export async function convertFileToGenerativePart(file: File): Promise<GenerativePart> {
  const base64EncodedData = await fileToBase64(file);
  return {
    inlineData: {
      mimeType: file.type,
      data: base64EncodedData,
    },
  };
}
