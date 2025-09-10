
import React, { useCallback, useState } from 'react';
import type { ImageData } from '../types';
import { UploadIcon, TrashIcon, CloseIcon } from './Icons';

interface ImageUploaderProps {
  onImageUpload: (files: FileList) => void;
  originalImages: ImageData[];
  onRemoveImage: (index: number) => void;
  onClearImages: () => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, originalImages, onRemoveImage, onClearImages }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      onImageUpload(event.target.files);
      // Resetea el input para permitir subir el mismo archivo de nuevo
      event.target.value = '';
    }
  };

  const handleDrop = useCallback((event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
      onImageUpload(event.dataTransfer.files);
    }
  }, [onImageUpload]);

  const handleDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };
  
  const handleDragEnter = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
  };

  const baseClasses = "relative flex flex-col items-center justify-center w-full min-h-32 border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-300 ease-in-out";
  const idleClasses = "border-gray-600 bg-gray-700/50 hover:bg-gray-700";
  const draggingClasses = "border-yellow-400 bg-yellow-900/50";

  return (
    <div className="flex flex-col gap-4">
        {originalImages.length > 0 && (
            <div className="flex justify-end">
                <button
                    onClick={onClearImages}
                    className="flex items-center gap-2 text-sm text-red-400 hover:text-red-300 transition-colors"
                >
                    <TrashIcon className="w-4 h-4" />
                    Limpiar Todo
                </button>
            </div>
        )}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
            {originalImages.map((image, index) => (
                <div key={index} className="relative aspect-square group">
                    <img src={image.base64} alt={`Previsualización ${index + 1}`} className="object-cover h-full w-full rounded-md" />
                    <button
                        onClick={() => onRemoveImage(index)}
                        className="absolute top-1 right-1 bg-black/50 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        aria-label={`Eliminar imagen ${index + 1}`}
                    >
                        <CloseIcon className="w-4 h-4" />
                    </button>
                </div>
            ))}
        </div>
        <label
            htmlFor="dropzone-file"
            className={`${baseClasses} ${isDragging ? draggingClasses : idleClasses}`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
        >
          <div className="flex flex-col items-center justify-center pt-5 pb-6 text-gray-400">
            <UploadIcon className="w-10 h-10 mb-3"/>
            <p className="mb-2 text-sm text-center"><span className="font-semibold text-yellow-300">Haz clic para subir</span> o arrastra y suelta</p>
            <p className="text-xs">PNG, JPG, WEBP</p>
          </div>
          <input id="dropzone-file" type="file" multiple className="hidden" onChange={handleFileChange} accept="image/png, image/jpeg, image/webp" />
        </label>
    </div>
  );
};
