
import React, { useState } from 'react';
import { StyledLyricsResponse, LyricLine } from '../types';

interface OutputDisplayProps {
  data: StyledLyricsResponse;
}

const InfluenceTag = ({ text }: { text: string }) => (
  <span className="text-indigo-500 font-bold uppercase text-[10px] tracking-widest mr-2">[{text}]</span>
);

const RenderLine: React.FC<{ line: LyricLine; showPhonetic: boolean }> = ({ line, showPhonetic }) => (
  <div className="group py-1 border-b border-white/5 last:border-0">
    <p className="text-zinc-100 text-lg leading-relaxed group-hover:text-white transition-colors">
      <InfluenceTag text={line.influence} />
      {showPhonetic ? line.phonetic : line.text}
    </p>
  </div>
);

export const OutputDisplay: React.FC<OutputDisplayProps> = ({ data }) => {
  const [copied, setCopied] = useState(false);
  const [promptCopied, setPromptCopied] = useState(false);
  const [showPhonetic, setShowPhonetic] = useState(false);

  const getFullFormattedText = () => {
    // We only export the ACTIVE view to prevent the music generator from repeating lines
    const lineFormatter = (l: LyricLine) => {
      const lineText = showPhonetic ? l.phonetic : l.text;
      return `[${l.influence}] ${lineText}`;
    };

    const blockA = `[ BLOCK A: ${data.blockA.title} ]\n[Vocal Logic: ${data.blockA.vocalStyle}]\n${data.blockA.verse1.map(lineFormatter).join('\n')}\n(Ad-libs: L:${data.blockA.adLibs.left} R:${data.blockA.adLibs.right} S:${data.blockA.adLibs.stereo})`;
    
    const blockB = `\n\n[ BLOCK B: THE HOOK ]\n[Vocal Logic: ${data.blockB.vocalStyle}]\n${data.blockB.chorus.map(lineFormatter).join('\n')}\n(Backing: ${data.blockB.backing})`;
    
    const blockC = `\n\n[ BLOCK C: ${data.blockC.title} ]\n[Vocal Logic: ${data.blockC.vocalStyle}]\n${data.blockC.verse2.map(lineFormatter).join('\n')}\n(Atmosphere: ${data.blockC.adLibs})`;
    
    const blockD = `\n\n[ BLOCK D: THE OUTRO ]\n${data.blockD.outro.join('\n')}`;

    return blockA + blockB + blockC + blockD;
  };

  const handleCopyScript = () => {
    navigator.clipboard.writeText(getFullFormattedText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyStylePrompt = () => {
    navigator.clipboard.writeText(data.productionBrief.aiMusicStylePrompt);
    setPromptCopied(true);
    setTimeout(() => setPromptCopied(false), 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-20">
      {/* Primary Export Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-zinc-950 p-6 rounded-3xl border border-indigo-500/20 shadow-2xl flex flex-col justify-between gap-4">
           <div>
              <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-2">AI Music Generator Style String</p>
              <p className="text-[11px] font-mono text-zinc-500 line-clamp-2 italic">"{data.productionBrief.aiMusicStylePrompt}"</p>
           </div>
           <button
            onClick={handleCopyStylePrompt}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all"
          >
            {promptCopied ? 'Style String Copied!' : 'Copy AI Style Prompt'}
          </button>
        </div>

        <div className="bg-zinc-950 p-6 rounded-3xl border border-zinc-900 shadow-2xl flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Active Script Mode</p>
            <div className="flex bg-zinc-900 p-1 rounded-full border border-zinc-800">
              <button
                onClick={() => setShowPhonetic(false)}
                className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-tighter transition-all ${!showPhonetic ? 'bg-zinc-100 text-black' : 'text-zinc-500'}`}
              >
                Standard
              </button>
              <button
                onClick={() => setShowPhonetic(true)}
                className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-tighter transition-all ${showPhonetic ? 'bg-emerald-600 text-white' : 'text-zinc-500'}`}
              >
                Phonetic
              </button>
            </div>
          </div>
          <button
            onClick={handleCopyScript}
            className="w-full bg-zinc-100 hover:bg-white text-black py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all"
          >
            {copied ? 'Script Copied!' : `Copy ${showPhonetic ? 'Phonetic' : 'Lyric'} Script`}
          </button>
        </div>
      </div>

      {/* Production Brief */}
      <section className="bg-zinc-950 border border-zinc-900 rounded-3xl overflow-hidden shadow-2xl">
        <div className="bg-zinc-900/50 px-8 py-4 border-b border-zinc-900 flex justify-between items-center">
          <h2 className="text-zinc-400 font-black uppercase text-[10px] tracking-[0.3em]">Theoretical Session Map</h2>
          <div className="flex gap-4">
             <span className="text-[10px] font-bold text-indigo-400 uppercase">{data.productionBrief.bpm} BPM</span>
             <span className="text-[10px] font-bold text-emerald-500 uppercase">{data.productionBrief.keySignature}</span>
          </div>
        </div>
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-zinc-900">
          <div className="space-y-1">
            <p className="text-zinc-600 text-[9px] font-black uppercase tracking-widest">Progression & Modulations</p>
            <p className="text-sm font-mono text-zinc-200">{data.productionBrief.progression}</p>
            <p className="text-[10px] text-zinc-500 italic mt-2">{data.productionBrief.theoreticNotes}</p>
          </div>
          <div className="space-y-1">
            <p className="text-zinc-600 text-[9px] font-black uppercase tracking-widest">Master Inspiration</p>
            <p className="text-sm font-medium text-indigo-300 italic">"{data.productionBrief.artisticInspiration}"</p>
            <p className="text-[10px] text-zinc-500 mt-2">{data.productionBrief.vibeSummary}</p>
          </div>
        </div>
        <div className="p-4 bg-zinc-900/20 text-center">
           <p className="text-zinc-600 text-[9px] font-black uppercase tracking-widest mb-1">Final Mastering Recommendation</p>
           <p className="text-xs font-mono text-emerald-500/60 uppercase">{data.productionBrief.masteringAdvice}</p>
        </div>
      </section>

      {/* Script Blocks */}
      <div className="space-y-12">
        <section className="bg-zinc-950 p-10 border border-zinc-900 rounded-3xl shadow-2xl mono">
          <h3 className="text-zinc-500 font-bold mb-2 uppercase tracking-tighter">[ BLOCK A: {data.blockA.title} ]</h3>
          <p className="text-zinc-400 text-[10px] mb-8 italic uppercase tracking-widest">[Logic: {data.blockA.vocalStyle}]</p>
          <div className="space-y-4">
            {data.blockA.verse1.map((line, i) => <RenderLine key={i} line={line} showPhonetic={showPhonetic} />)}
          </div>
        </section>

        <section className="bg-indigo-950/20 p-10 border border-indigo-500/20 rounded-3xl mono shadow-2xl relative">
          <h3 className="text-indigo-400 font-black mb-2 uppercase tracking-[0.2em]">[ BLOCK B: THE HOOK ]</h3>
          <p className="text-indigo-300/40 text-[10px] mb-8 italic uppercase tracking-widest">[Logic: {data.blockB.vocalStyle}]</p>
          <div className="space-y-6 text-center md:text-left">
            {data.blockB.chorus.map((line, i) => <RenderLine key={i} line={line} showPhonetic={showPhonetic} />)}
          </div>
        </section>

        <section className="bg-zinc-950 p-10 border border-zinc-900 rounded-3xl shadow-2xl mono">
          <h3 className="text-rose-600/80 font-bold mb-2 uppercase tracking-tighter">[ BLOCK C: {data.blockC.title} ]</h3>
          <p className="text-zinc-400 text-[10px] mb-8 italic uppercase tracking-widest">[Logic: {data.blockC.vocalStyle}]</p>
          <div className="space-y-4">
            {data.blockC.verse2.map((line, i) => <RenderLine key={i} line={line} showPhonetic={showPhonetic} />)}
          </div>
        </section>

        <section className="bg-zinc-900/10 p-10 border border-zinc-900/50 rounded-3xl mono opacity-60">
          <h3 className="text-zinc-600 font-bold mb-4 uppercase tracking-tighter">[ BLOCK D: OUTRO ]</h3>
          <div className="space-y-2">
            {data.blockD.outro.map((line, i) => (
              <p key={i} className="text-zinc-500 text-sm italic">{line}</p>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
