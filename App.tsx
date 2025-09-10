
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { PromptInput } from './components/PromptInput';
import { ActionButton } from './components/ActionButton';
import { ImageDisplay } from './components/ImageDisplay';
import { ErrorMessage } from './components/ErrorMessage';
import { editImageWithGemini } from './services/geminiService';
import { convertFileToGenerativePart } from './utils/fileUtils';
import type { ImageData } from './types';
import { BananaIcon, SparklesIcon } from './components/Icons';

const App: React.FC = () => {
  const [originalImages, setOriginalImages] = useState<ImageData[]>([]);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [editedText, setEditedText] = useState<string | null>(null);

  const handleImageUpload = (files: FileList) => {
    const newImages: ImageData[] = [];
    const promises = Array.from(files).map(file => {
        return new Promise<void>((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => {
                newImages.push({
                    file: file,
                    base64: reader.result as string,
                });
                resolve();
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    });

    Promise.all(promises).then(() => {
        setOriginalImages(prev => [...prev, ...newImages]);
        setEditedImage(null);
        setError(null);
        setEditedText(null);
    }).catch(() => {
        setError("Error al leer uno o más archivos de imagen.");
    });
  };

  const handleRemoveImage = (index: number) => {
    setOriginalImages(prev => prev.filter((_, i) => i !== index));
  };
  
  const handleClearImages = () => {
    setOriginalImages([]);
  };

  const handleEditRequest = useCallback(async () => {
    if (originalImages.length === 0 || !prompt) {
      setError("Por favor, sube al menos una imagen y escribe una instrucción.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setEditedImage(null);
    setEditedText(null);

    try {
      const imageParts = await Promise.all(
        originalImages.map(img => convertFileToGenerativePart(img.file))
      );
      
      const { newImageBase64, newText } = await editImageWithGemini(imageParts, prompt);
      
      if (newImageBase64) {
        // Asumimos que la respuesta es PNG, podría necesitar ajuste si la API devuelve otro tipo
        setEditedImage(`data:image/png;base64,${newImageBase64}`);
      } else {
        setError("La IA no devolvió una imagen. Inténtalo de nuevo con otras instrucciones.");
      }
      
      if (newText) {
        setEditedText(newText);
      }

    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Ocurrió un error inesperado al editar la imagen.");
    } finally {
      setIsLoading(false);
    }
  }, [originalImages, prompt]);

  const handleUseAsOriginal = useCallback(() => {
    if (!editedImage) return;

    const mimeType = editedImage.match(/data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+).*,.*/)?.[1] || 'image/png';
    const byteString = atob(editedImage.split(',')[1]);
    const arrayBuffer = new ArrayBuffer(byteString.length);
    const uint8Array = new Uint8Array(arrayBuffer);
    for (let i = 0; i < byteString.length; i++) {
        uint8Array[i] = byteString.charCodeAt(i);
    }
    const blob = new Blob([uint8Array], { type: mimeType });
    const fileName = `edicion-iterativa.${mimeType.split('/')[1] || 'png'}`;
    const newFile = new File([blob], fileName, { type: mimeType });
    
    setOriginalImages([{
        file: newFile,
        base64: editedImage,
    }]);

    setEditedImage(null);
    setEditedText(null);
    setPrompt('');
    setError(null);
    
    window.scrollTo({ top: 0, behavior: 'smooth' });

  }, [editedImage]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Columna de Controles */}
          <div className="flex flex-col space-y-6 bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700">
            <div>
                <h2 className="text-2xl font-bold text-yellow-300 flex items-center mb-1">
                    <BananaIcon className="w-6 h-6 mr-2"/>
                    Paso 1: Sube tus Imágenes
                </h2>
                <p className="text-gray-400">Selecciona o arrastra una o más imágenes.</p>
            </div>
            <ImageUploader 
                onImageUpload={handleImageUpload} 
                originalImages={originalImages}
                onRemoveImage={handleRemoveImage}
                onClearImages={handleClearImages}
            />
            
            <div>
                 <h2 className="text-2xl font-bold text-yellow-300 flex items-center mb-1">
                    <SparklesIcon className="w-6 h-6 mr-2"/>
                    Paso 2: Describe tu Edición
                </h2>
                <p className="text-gray-400">Sé específico. Por ejemplo: "fusiona estos paisajes en uno solo con estilo de atardecer".</p>
            </div>
            <PromptInput prompt={prompt} setPrompt={setPrompt} disabled={originalImages.length === 0 || isLoading} />
            
            <ActionButton onClick={handleEditRequest} isLoading={isLoading} disabled={originalImages.length === 0 || !prompt} />
            
            {error && <ErrorMessage message={error} />}
          </div>

          {/* Columna de Resultados */}
          <div className="flex justify-center items-start">
            <ImageDisplay 
              title="Resultado Generado" 
              imageSrc={editedImage} 
              isLoading={isLoading}
              text={editedText}
              onUseAsOriginal={handleUseAsOriginal}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
