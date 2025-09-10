
import React from 'react';
import { BananaIcon } from './Icons';

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 shadow-lg sticky top-0 z-10">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-center">
        <BananaIcon className="w-10 h-10 text-yellow-300 mr-3 animate-pulse"/>
        <h1 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500">
          Editor de Imágenes Nano Banana
        </h1>
      </div>
    </header>
  );
};
