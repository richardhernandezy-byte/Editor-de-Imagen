
import React from 'react';

interface PromptInputProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  disabled: boolean;
}

export const PromptInput: React.FC<PromptInputProps> = ({ prompt, setPrompt, disabled }) => {
  return (
    <textarea
      value={prompt}
      onChange={(e) => setPrompt(e.target.value)}
      placeholder={disabled ? "Sube una imagen primero..." : "Ej: Añade un cielo estrellado al fondo..."}
      disabled={disabled}
      rows={4}
      className="w-full p-3 bg-gray-700 border-2 border-gray-600 rounded-lg text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 focus:outline-none transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
    />
  );
};
