
import React from 'react';
import { ImageIcon, SpinnerIcon, DownloadIcon, CycleIcon } from './Icons';

interface ImageDisplayProps {
  title: string;
  imageSrc: string | null;
  isLoading?: boolean;
  text?: string | null;
  onUseAsOriginal?: () => void;
}

const Placeholder: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full text-gray-500">
        <ImageIcon className="w-16 h-16 mb-2"/>
        <p className="text-center">El resultado de la IA aparecerá aquí.</p>
    </div>
);

const Loader: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full text-yellow-400">
        <SpinnerIcon className="w-16 h-16 animate-spin"/>
        <p className="mt-4 text-lg">La IA está creando...</p>
    </div>
);


export const ImageDisplay: React.FC<ImageDisplayProps> = ({ title, imageSrc, isLoading = false, text, onUseAsOriginal }) => {
  const handleSaveImage = () => {
    if (!imageSrc) return;
    const link = document.createElement('a');
    link.href = imageSrc;
    
    const mimeType = imageSrc.split(';')[0].split(':')[1];
    const extension = mimeType.split('/')[1] || 'png';
    link.download = `imagen-editada-nano-banana.${extension}`;
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-lg flex flex-col space-y-3">
        <h3 className="text-xl font-semibold text-center text-yellow-300">{title}</h3>
        <div className="aspect-square w-full bg-gray-800 rounded-xl border-2 border-gray-700 flex items-center justify-center p-2 shadow-inner overflow-hidden">
        {isLoading ? (
            <Loader />
        ) : imageSrc ? (
            <img src={imageSrc} alt={title} className="object-contain max-h-full max-w-full rounded-md" />
        ) : (
            <Placeholder />
        )}
        </div>
        {text && !isLoading && (
            <div className="bg-gray-800 border border-gray-700 p-3 rounded-lg text-sm text-gray-300">
                <p className="font-semibold text-yellow-400 mb-1">Comentario de la IA:</p>
                <p>{text}</p>
            </div>
        )}
        {imageSrc && !isLoading && (
          <div className="flex flex-col sm:flex-row gap-2">
            <button
              onClick={handleSaveImage}
              className="w-full flex items-center justify-center text-md font-bold py-2 px-4 rounded-lg transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-green-500/50 bg-gradient-to-r from-green-500 to-green-700 text-white hover:from-green-600 hover:to-green-800 shadow-lg hover:shadow-green-500/30"
              aria-label="Guardar la imagen editada"
            >
              <DownloadIcon className="w-5 h-5 mr-2" />
              Guardar Imagen
            </button>
            {onUseAsOriginal && (
              <button
                onClick={onUseAsOriginal}
                className="w-full flex items-center justify-center text-md font-bold py-2 px-4 rounded-lg transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-blue-500/50 bg-gradient-to-r from-blue-500 to-blue-700 text-white hover:from-blue-600 hover:to-blue-800 shadow-lg hover:shadow-blue-500/30"
                aria-label="Usar esta imagen para seguir editando"
              >
                <CycleIcon className="w-5 h-5 mr-2" />
                Editar de Nuevo
              </button>
            )}
          </div>
        )}
    </div>
  );
};
