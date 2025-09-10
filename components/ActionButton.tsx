
import React from 'react';
import { MagicWandIcon, SpinnerIcon } from './Icons';

interface ActionButtonProps {
  onClick: () => void;
  isLoading: boolean;
  disabled: boolean;
}

export const ActionButton: React.FC<ActionButtonProps> = ({ onClick, isLoading, disabled }) => {
  const isDisabled = isLoading || disabled;

  return (
    <button
      onClick={onClick}
      disabled={isDisabled}
      className={`w-full flex items-center justify-center text-lg font-bold py-3 px-6 rounded-lg transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-yellow-500/50
        ${isDisabled
          ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
          : 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-gray-900 hover:from-yellow-500 hover:to-yellow-700 shadow-lg hover:shadow-yellow-500/30'
        }`}
    >
      {isLoading ? (
        <>
          <SpinnerIcon className="w-6 h-6 mr-3 animate-spin" />
          Procesando...
        </>
      ) : (
        <>
          <MagicWandIcon className="w-6 h-6 mr-3" />
          Retocar Imagen
        </>
      )}
    </button>
  );
};
