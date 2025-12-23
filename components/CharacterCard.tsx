import React from 'react';
import { Character } from '../types';

interface CharacterCardProps {
  character: Character;
  imageUrl?: string;
}

const CharacterCard: React.FC<CharacterCardProps> = ({ character, imageUrl }) => {
  return (
    <div className="bg-discworld-card border border-discworld-accent/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col h-full transform transition-all duration-500 hover:-translate-y-2 hover:shadow-discworld-accent/10 group">
      {/* Visual Area */}
      <div className="relative w-full aspect-square bg-black/60 overflow-hidden">
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt={character.name} 
            className="w-full h-full object-cover animate-fade-in group-hover:scale-110 transition-transform duration-[2000ms] ease-out"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
            <div className="relative">
              <div className="w-16 h-16 border-2 border-discworld-gold/10 border-t-discworld-gold/60 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-discworld-accent/10 border-b-discworld-accent/60 rounded-full animate-spin-slow"></div>
              </div>
            </div>
            <span className="mt-6 text-[10px] font-serif uppercase tracking-[0.2em] text-discworld-gold/40 animate-pulse text-center leading-loose">
              Esperando turno en el<br/>valle de Oi Dong
            </span>
          </div>
        )}
        {/* Overlay subtle texture */}
        <div className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-20 bg-[url('https://www.transparenttextures.com/patterns/paper.png')]"></div>
      </div>

      {/* Text Area */}
      <div className="p-6 flex flex-col flex-grow relative">
        <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-discworld-gold/5 to-transparent"></div>

        <h3 className="text-xl font-serif font-bold text-discworld-gold mb-2 group-hover:text-white transition-colors">
          {character.name}
        </h3>
        
        <div className="w-10 h-0.5 bg-discworld-accent/30 mb-4 rounded-full group-hover:w-20 group-hover:bg-discworld-accent transition-all duration-700"></div>
        
        <p className="text-gray-300 text-sm leading-relaxed mb-6 flex-grow font-sans font-light italic">
          "{character.description}"
        </p>

        {character.details && character.details.length > 0 && (
          <div className="mt-auto pt-4 border-t border-white/5 space-y-2">
            {character.details.map((d, i) => (
              <div key={i} className="text-[11px] text-discworld-muted flex items-start">
                <span className="text-discworld-gold/60 mr-2 select-none">✦</span>
                <span className="line-clamp-2 leading-snug">{d}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CharacterCard;