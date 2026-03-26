
import React, { useState } from 'react';
import { geminiService } from './services/geminiService';
import { STYLE_OPTIONS, VOCAL_MODES } from './constants';
import { StyledLyricsResponse } from './types';
import { StyleCard } from './components/StyleCard';
import { OutputDisplay } from './components/OutputDisplay';

const App: React.FC = () => {
  const [rawLyrics, setRawLyrics] = useState('');
  const [styleIntent, setStyleIntent] = useState('');
  const [selectedStyle, setSelectedStyle] = useState(STYLE_OPTIONS[0].id);
  const [selectedVocalMode, setSelectedVocalMode] = useState(VOCAL_MODES[0]);
  const [weirdness, setWeirdness] = useState(30);
  const [subdivision, setSubdivision] = useState('Trap-Chopper');
  const [isProcessing, setIsProcessing] = useState(false);
  const [output, setOutput] = useState<StyledLyricsResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleStylize = async () => {
    if (!rawLyrics.trim()) {
      setError("Please enter source material.");
      return;
    }

    setIsProcessing(true);
    setError(null);
    setOutput(null);

    try {
      const result = await geminiService.stylizeLyrics(
        rawLyrics, 
        selectedStyle, 
        styleIntent, 
        weirdness, 
        subdivision,
        selectedVocalMode
      );
      setOutput(result);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505]">
      <header className="sticky top-0 z-50 glass border-b border-white/5 px-6 py-4 mb-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-white p-1 rounded-lg">
              <svg className="w-5 h-5 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 3v18M3 12h18" />
              </svg>
            </div>
            <div>
              <h1 className="text-md font-black tracking-tighter uppercase leading-none">LyricLab <span className="text-indigo-500 italic">Vocal Engine</span></h1>
              <p className="text-[8px] text-zinc-600 font-bold uppercase tracking-[0.3em]">Universal Session Architect v5.0</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-[9px] font-mono text-zinc-500 uppercase tracking-widest">
            <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span> SESSION: ACTIVE</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Sidebar Console */}
        <aside className="lg:col-span-5 space-y-8 h-fit lg:sticky lg:top-28">
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600">01. Source Fragments</label>
              <button onClick={() => setRawLyrics('')} className="text-[8px] text-zinc-700 hover:text-white uppercase font-bold transition-colors">Clear</button>
            </div>
            <textarea
              value={rawLyrics}
              onChange={(e) => setRawLyrics(e.target.value)}
              placeholder="Paste raw verses, voice memos, or rough notes..."
              className="w-full h-36 bg-zinc-950 border border-zinc-900 rounded-2xl p-4 text-zinc-300 focus:ring-1 focus:ring-indigo-900 outline-none transition-all resize-none font-medium text-sm shadow-inner"
            />
          </section>

          <section className="space-y-6 bg-zinc-950/40 p-6 rounded-3xl border border-zinc-900 shadow-xl">
             <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600">02. Vocal Performance Mode</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2">
                {VOCAL_MODES.map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setSelectedVocalMode(mode)}
                    className={`py-2 px-3 text-[9px] font-black uppercase tracking-tighter rounded-lg border transition-all ${
                      selectedVocalMode === mode ? 'bg-zinc-100 text-black border-white shadow-lg' : 'bg-zinc-900/50 text-zinc-500 border-zinc-800 hover:border-zinc-700'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600">03. Phonetic Distortion</label>
                <span className="text-indigo-400 font-mono text-xs font-bold">{weirdness}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={weirdness}
                onChange={(e) => setWeirdness(parseInt(e.target.value))}
                className="w-full accent-indigo-500 bg-zinc-900 h-1 rounded-full appearance-none cursor-pointer"
              />
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600">04. Subdivision Quantization</label>
              <div className="grid grid-cols-3 gap-1 bg-zinc-900/50 p-1 rounded-xl border border-zinc-800 overflow-hidden">
                {['Boom Bap', 'Trap-Chopper', 'Pop-Sync', 'Rubato', 'Double-Time', 'Swing'].map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setSubdivision(mode)}
                    className={`py-2 text-[8px] font-black uppercase tracking-tighter transition-all rounded-lg ${
                      subdivision === mode ? 'bg-indigo-600 text-white shadow-lg' : 'text-zinc-600 hover:text-zinc-400'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="space-y-3">
             <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600">05. Genre Foundation</label>
             <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2">
              {STYLE_OPTIONS.map((style) => (
                <StyleCard
                  key={style.id}
                  style={style}
                  isSelected={selectedStyle === style.id}
                  onSelect={setSelectedStyle}
                />
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600">06. Critical Directives</label>
            <textarea
              value={styleIntent}
              onChange={(e) => setStyleIntent(e.target.value)}
              placeholder='e.g., "Chopin influence, 140bpm, noir street gospel..."'
              className="w-full h-16 bg-zinc-950 border border-zinc-900 rounded-2xl p-4 text-zinc-400 focus:ring-1 focus:ring-emerald-900 outline-none transition-all resize-none font-mono text-[10px]"
            />
          </section>

          <button
            onClick={handleStylize}
            disabled={isProcessing}
            className={`w-full py-5 rounded-2xl font-black uppercase tracking-[0.4em] transition-all relative overflow-hidden group border border-white/5 ${
              isProcessing 
                ? 'bg-zinc-900 text-zinc-600 cursor-not-allowed' 
                : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-2xl active:scale-[0.98]'
            }`}
          >
            <span className="relative z-10">{isProcessing ? 'Engineering Session...' : 'Launch Global Session'}</span>
          </button>

          {error && <p className="text-rose-500 text-[10px] font-black text-center uppercase tracking-widest">{error}</p>}
        </aside>

        {/* Studio Output Display */}
        <div className="lg:col-span-7">
          {output ? (
            <OutputDisplay data={output} />
          ) : (
            <div className="h-full min-h-[900px] border border-zinc-900 rounded-[3rem] flex flex-col items-center justify-center text-center p-12 bg-zinc-950/20 backdrop-blur-xl relative overflow-hidden">
               <div className="absolute top-10 right-10 w-32 h-32 bg-indigo-500/10 blur-[100px] rounded-full"></div>
               <div className="relative z-10">
                  <div className="w-20 h-20 rounded-[2rem] border border-zinc-900 flex items-center justify-center text-zinc-800 bg-zinc-950/50 mb-8 mx-auto shadow-inner">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
                      <path d="M12 1v22M5 12h14" />
                    </svg>
                  </div>
                  <h2 className="text-lg font-black text-zinc-800 uppercase tracking-[0.5em] mb-4 italic">Engine Awaiting Buffer</h2>
                  <p className="text-zinc-700 max-w-xs mx-auto text-[10px] font-bold uppercase tracking-widest leading-loose">
                    Multi-Genre logic enabled. Vocal mode defined. Phonetic mapping armed. Provide source material to begin the master arrangement.
                  </p>
               </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
