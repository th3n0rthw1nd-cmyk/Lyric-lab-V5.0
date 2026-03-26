
import { GoogleGenAI, Type } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";
import { StyledLyricsResponse } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API Key not found.");
    }
    this.ai = new GoogleGenAI({ apiKey });
  }

  async stylizeLyrics(
    rawLyrics: string, 
    styleId: string, 
    styleIntent: string, 
    weirdness: number, 
    subdivision: string,
    vocalMode: string
  ): Promise<StyledLyricsResponse> {
    const response = await this.ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: `
BASE STYLE: ${styleId}
VOCAL MODE: ${vocalMode}
STYLE INTENT (USER NOTES): ${styleIntent}
PHONETIC WEIRDNESS: ${weirdness}%
RHYTHMIC SUBDIVISION: ${subdivision}
RAW LYRICS SOURCE: ${rawLyrics}
      `,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            productionBrief: {
              type: Type.OBJECT,
              properties: {
                bpm: { type: Type.NUMBER },
                keySignature: { type: Type.STRING },
                progression: { type: Type.STRING },
                theoreticNotes: { type: Type.STRING },
                artisticInspiration: { type: Type.STRING },
                vibeSummary: { type: Type.STRING },
                masteringAdvice: { type: Type.STRING },
                aiMusicStylePrompt: { type: Type.STRING }
              },
              required: ["bpm", "keySignature", "progression", "theoreticNotes", "artisticInspiration", "vibeSummary", "masteringAdvice", "aiMusicStylePrompt"]
            },
            blockA: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                vocalStyle: { type: Type.STRING },
                verse1: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      text: { type: Type.STRING },
                      influence: { type: Type.STRING },
                      phonetic: { type: Type.STRING }
                    },
                    required: ["text", "influence", "phonetic"]
                  }
                },
                adLibs: {
                  type: Type.OBJECT,
                  properties: {
                    left: { type: Type.STRING },
                    right: { type: Type.STRING },
                    stereo: { type: Type.STRING }
                  },
                  required: ["left", "right", "stereo"]
                }
              },
              required: ["title", "vocalStyle", "verse1", "adLibs"]
            },
            blockB: {
              type: Type.OBJECT,
              properties: {
                vocalStyle: { type: Type.STRING },
                chorus: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      text: { type: Type.STRING },
                      influence: { type: Type.STRING },
                      phonetic: { type: Type.STRING }
                    },
                    required: ["text", "influence", "phonetic"]
                  }
                },
                backing: { type: Type.STRING },
                channels: {
                  type: Type.OBJECT,
                  properties: {
                    left: { type: Type.STRING },
                    right: { type: Type.STRING },
                    stereo: { type: Type.STRING }
                  },
                  required: ["left", "right", "stereo"]
                }
              },
              required: ["vocalStyle", "chorus", "backing", "channels"]
            },
            blockC: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                vocalStyle: { type: Type.STRING },
                verse2: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      text: { type: Type.STRING },
                      influence: { type: Type.STRING },
                      phonetic: { type: Type.STRING }
                    },
                    required: ["text", "influence", "phonetic"]
                  }
                },
                adLibs: { type: Type.STRING }
              },
              required: ["title", "vocalStyle", "verse2", "adLibs"]
            },
            blockD: {
              type: Type.OBJECT,
              properties: {
                vocalStyle: { type: Type.STRING },
                outro: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["vocalStyle", "outro"]
            }
          },
          required: ["productionBrief", "blockA", "blockB", "blockC", "blockD"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from engine.");
    return JSON.parse(text);
  }
}

export const geminiService = new GeminiService();
