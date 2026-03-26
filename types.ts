
export interface AdLibs {
  left: string;
  right: string;
  stereo: string;
}

export interface Channels {
  left: string;
  right: string;
  stereo: string;
}

export interface LyricLine {
  text: string;
  influence: string; 
  phonetic: string; 
}

export interface ProductionBrief {
  bpm: number;
  keySignature: string;
  progression: string;
  theoreticNotes: string; 
  artisticInspiration: string; 
  vibeSummary: string;
  masteringAdvice: string;
  aiMusicStylePrompt: string; // Compressed < 1000 char prompt for AI music generators
}

export interface LyricBlockA {
  title: string;
  vocalStyle: string;
  verse1: LyricLine[];
  adLibs: AdLibs;
}

export interface LyricBlockB {
  vocalStyle: string;
  chorus: LyricLine[];
  backing: string;
  channels: Channels;
}

export interface LyricBlockC {
  title: string;
  vocalStyle: string;
  verse2: LyricLine[];
  adLibs: string; 
}

export interface LyricBlockD {
  vocalStyle: string;
  outro: string[];
}

export interface StyledLyricsResponse {
  productionBrief: ProductionBrief;
  blockA: LyricBlockA;
  blockB: LyricBlockB;
  blockC: LyricBlockC;
  blockD: LyricBlockD;
}

export interface StyleOption {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}
