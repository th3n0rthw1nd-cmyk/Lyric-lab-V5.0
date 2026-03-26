
import React from 'react';
import { StyleOption } from '../types';

interface StyleCardProps {
  style: StyleOption;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export const StyleCard: React.FC<StyleCardProps> = ({ style, isSelected, onSelect }) => {
  return (
    <button
      onClick={() => onSelect(style.id)}
      className={`relative flex flex-col items-start p-4 rounded-xl transition-all duration-300 text-left border-2 ${
        isSelected 
          ? `bg-zinc-900 border-white ring-2 ring-white ring-opacity-10 scale-[1.02] z-10 shadow-xl` 
          : 'bg-zinc-900/40 border-zinc-800 hover:border-zinc-600'
      }`}
    >
      <div className={`text-2xl mb-2 p-2 rounded-lg bg-gradient-to-br ${style.color}`}>
        {style.icon}
      </div>
      <h3 className="font-bold text-lg mb-1">{style.name}</h3>
      <p className="text-sm text-zinc-400 leading-tight">{style.description}</p>
      
      {isSelected && (
        <div className="absolute top-2 right-2 flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
        </div>
      )}
    </button>
  );
};
