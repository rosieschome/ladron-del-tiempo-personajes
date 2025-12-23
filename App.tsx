import React, { useState, useMemo, useEffect, useRef } from 'react';
import { CHARACTER_GROUPS } from './constants';
import CharacterCard from './components/CharacterCard';
import { CharacterGroup, Character } from './types';
import { generateCharacterImage } from './services/geminiService';

const STORAGE_KEY = 'discworld_v2_gallery';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0 });
  
  // Cargar imágenes guardadas
  const [generatedImages, setGeneratedImages] = useState<Record<string, string>>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  });

  // Lista plana de todos los personajes para el procesador
  const allCharacters = useMemo(() => 
    CHARACTER_GROUPS.flatMap(g => g.characters), 
  []);

  // Procesador automático de imágenes faltantes
  useEffect(() => {
    const processMissingImages = async () => {
      if (isProcessing) return;

      const missing = allCharacters.filter(c => !generatedImages[c.id]);
      if (missing.length === 0) return;

      setIsProcessing(true);
      setProgress({ current: 0, total: missing.length });

      const newImages = { ...generatedImages };

      for (let i = 0; i < missing.length; i++) {
        const char = missing[i];
        setProgress(p => ({ ...p, current: i + 1 }));
        
        try {
          // Generar con reintentos mínimos y pausa para respetar la API
          const url = await generateCharacterImage(char.name, char.description);
          newImages[char.id] = url;
          
          // Guardar progreso inmediatamente para no perderlo si el usuario cierra
          setGeneratedImages({ ...newImages });
          localStorage.setItem(STORAGE_KEY, JSON.stringify(newImages));
          
          // Pausa de cortesía para la API (2 segundos entre generaciones)
          await new Promise(r => setTimeout(r, 2000));
        } catch (error) {
          console.error(`Error con ${char.name}, saltando...`, error);
          // Si falla uno, esperamos un poco más antes del siguiente
          await new Promise(r => setTimeout(r, 5000));
        }
      }
      setIsProcessing(false);
    };

    processMissingImages();
  }, [allCharacters, generatedImages, isProcessing]);

  const filteredGroups = useMemo(() => {
    const lowerTerm = searchTerm.toLowerCase();
    if (!lowerTerm) return CHARACTER_GROUPS;

    return CHARACTER_GROUPS.map(group => {
      const matchingChars = group.characters.filter(char => 
        char.name.toLowerCase().includes(lowerTerm) || 
        char.description.toLowerCase().includes(lowerTerm)
      );
      return matchingChars.length > 0 ? { ...group, characters: matchingChars } : null;
    }).filter(Boolean) as CharacterGroup[];
  }, [searchTerm]);

  return (
    <div className="min-h-screen flex flex-col bg-discworld-bg">
      {/* Header con Barra de Progreso */}
      <header className="sticky top-0 z-50 bg-discworld-bg/95 backdrop-blur-md border-b border-discworld-accent/30 shadow-2xl">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="bg-discworld-gold p-2 rounded-full shadow-lg shrink-0">
                <svg className="w-6 h-6 text-discworld-bg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h1 className="text-xl md:text-2xl font-serif font-bold text-white tracking-tight">
                Ladrón del <span className="text-discworld-accent">Tiempo</span>
              </h1>
            </div>

            <div className="relative w-full md:w-96">
              <input
                type="text"
                placeholder="Buscar en el registro de Lu-Tze..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-black/40 border border-discworld-gold/30 rounded-full text-discworld-gold focus:outline-none focus:border-discworld-accent transition-all"
              />
              <svg className="absolute left-3 top-2.5 w-5 h-5 text-discworld-gold/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>
        
        {/* Barra de Progreso de Generación */}
        {isProcessing && (
          <div className="absolute bottom-0 left-0 w-full h-1 bg-black/20">
            <div 
              className="h-full bg-discworld-gold transition-all duration-1000 ease-out"
              style={{ width: `${(progress.current / progress.total) * 100}%` }}
            ></div>
            <div className="absolute -top-6 right-4 text-[10px] font-mono text-discworld-gold uppercase tracking-tighter">
              Materializando: {progress.current}/{progress.total}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-12">
        <div className="space-y-20">
          {filteredGroups.map((group) => (
            <section key={group.id} className="animate-fade-in">
              <div className="mb-10 border-l-4 border-discworld-accent pl-6">
                <h2 className="text-3xl font-serif font-bold text-white mb-2">{group.title}</h2>
                <p className="text-discworld-muted max-w-2xl">{group.description}</p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {group.characters.map((character) => (
                  <CharacterCard 
                    key={character.id} 
                    character={character} 
                    imageUrl={generatedImages[character.id]}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>

        {filteredGroups.length === 0 && (
          <div className="text-center py-32 opacity-40">
            <p className="text-2xl font-serif text-discworld-gold italic">"El tiempo es una ilusión que no contiene ese nombre."</p>
          </div>
        )}
      </main>

      <footer className="bg-black/20 border-t border-white/5 py-10 mt-20">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-discworld-muted text-xs uppercase tracking-widest mb-1">Inspirado por Sir Terry Pratchett</p>
            <p className="text-discworld-gold/60 text-[10px] italic">Estilo Artístico: Josh Kirby (1928-2001)</p>
          </div>
          <button 
            onClick={() => { if(confirm('¿Borrar galería y regenerar todo?')) { localStorage.removeItem(STORAGE_KEY); window.location.reload(); }}}
            className="text-[10px] text-discworld-accent/40 hover:text-discworld-accent hover:border-discworld-accent transition-all border border-discworld-accent/20 px-4 py-2 rounded-full uppercase tracking-widest"
          >
            Reiniciar Flujo Temporal
          </button>
        </div>
      </footer>
    </div>
  );
};

export default App;