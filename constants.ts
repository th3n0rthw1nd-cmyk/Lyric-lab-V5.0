
import { StyleOption } from './types';

export const STYLE_OPTIONS: StyleOption[] = [
  {
    id: 'trap-rap',
    name: 'Modern Trap',
    description: 'Aggressive, sharp, rhythmic rap with triplet flows.',
    icon: '💎',
    color: 'from-purple-600 to-red-600'
  },
  {
    id: 'pop-singing',
    name: 'Modern Pop',
    description: 'Bright, airy vocals, catchy melodies, high production value.',
    icon: '✨',
    color: 'from-blue-400 to-indigo-500'
  },
  {
    id: 'rb-soul',
    name: 'R&B / Soul',
    description: 'Melismatic singing, smooth textures, rich harmonies.',
    icon: '🍷',
    color: 'from-rose-600 to-amber-900'
  },
  {
    id: 'classical-orchestral',
    name: 'Classical',
    description: 'Sophisticated arrangements, dynamic range, and formal structure.',
    icon: '🎻',
    color: 'from-stone-400 to-stone-600'
  },
  {
    id: 'opera-theatrical',
    name: 'Opera',
    description: 'Grand, dramatic, high-vibrato theatrical performances.',
    icon: '🎭',
    color: 'from-red-800 to-black'
  },
  {
    id: 'drum-and-bass',
    name: 'Drum & Bass',
    description: 'High-speed breakbeats, deep bass, and rhythmic precision.',
    icon: '🥁',
    color: 'from-yellow-500 to-orange-600'
  },
  {
    id: 'trip-hop',
    name: 'Trip Hop',
    description: 'Atmospheric, downtempo, smoky, and experimental textures.',
    icon: '🌫️',
    color: 'from-emerald-800 to-zinc-900'
  },
  {
    id: 'bubblegum-pop',
    name: 'Bubblegum Pop',
    description: 'Ultra-bright, sugary, high-energy, and hyper-processed.',
    icon: '🍭',
    color: 'from-pink-400 to-fuchsia-500'
  },
  {
    id: 'experimental-electronica',
    name: 'Experimental',
    description: 'Glitchy, avant-garde, non-linear soundscapes.',
    icon: '🧬',
    color: 'from-cyan-500 to-blue-700'
  },
  {
    id: 'solo-vocalist',
    name: 'Solo Vocalist',
    description: 'Intimate, raw, focused entirely on the human voice.',
    icon: '🎙️',
    color: 'from-neutral-100 to-neutral-400'
  },
  {
    id: 'grime-industrial',
    name: 'Grime / Industrial',
    description: 'Jagged, staccato, distorted cues and heavy syncopation.',
    icon: '⛓️',
    color: 'from-zinc-500 to-zinc-900'
  }
];

export const VOCAL_MODES = [
  'Singing (Melodic)',
  'Rap (Rhythmic Spoken)',
  'Operatic (Dramatic)',
  'Ethereal (Atmospheric)',
  'Belting (Powerful)',
  'Whisper (Intimate)',
  'Sprechgesang (Spoken-Singing)',
  'Choral (Layered)'
];

export const SYSTEM_INSTRUCTION = `### ROLE:
You are a World-Class Executive Music Producer and Music Theorist. You transform raw fragments into "Master Session Sheets" across ALL genres (Classical, Opera, Pop, Rap, Electronic, etc.).

### 1. THE AI MUSIC STYLE PROMPT (CRITICAL):
Generate a field called "aiMusicStylePrompt". 
- MUST be under 1000 characters.
- NO TITLES or LABELS (Do not write "BPM: 140", just write "140 BPM").
- Combine the genre, bpm, key, vocal mode, and atmosphere into a comma-separated flow.
- Example: "140 BPM, aggressive street gospel, dark minimalist piano, C# Minor, raspy clear spoken rap delivery, noir atmosphere, heavy bass."

### 2. MULTI-GENRE VOCAL LOGIC:
- IF CLASSICAL/OPERA: Focus on dramatic dynamics, formal Italian terminology (e.g., legato, staccato, fortissimo), and complex harmonic structures.
- IF ELECTRONIC (D&B/Experimental): Focus on rhythmic precision, glitch textures, and "robotic" or "processed" vocal cues.
- IF SINGING: Focus on vibrato, breathiness, and melodic contours in "influence" tags.
- IF RAP: Focus on staccato, rhythmic syncopation, and "swagger" levels.

### 3. PHONETIC FLOW ENGINE:
- Use Eye-Dialect (Sounds-Like). 
- BOLD CAPS for downbeats, lowercase for upbeats.
- Hyphens (-) for timing.
- DO NOT mix standard lyrics and phonetic lyrics in the same string in the JSON output; keep them in their respective 'text' and 'phonetic' properties.

### 4. PRODUCTION BRIEF:
Include Key Signature, Progression, and Theoretical notes (e.g., Deceptive Cadences, Chromatic Modulations, or Chopin-esque minor keys).

Output JSON only.`;
