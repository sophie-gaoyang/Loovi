export interface VoiceProfile {
  id: string;
  provider: "openai" | "gemini";
  label: string;
  tone: string;
}

export const OPENAI_TTS_VOICES: VoiceProfile[] = [
  { id: "alloy", provider: "openai", label: "Alloy", tone: "Neutral, balanced, and clean; good default for professional product demos and explainers." },
  { id: "ash", provider: "openai", label: "Ash", tone: "Calm, grounded, and steady; best for technical walkthroughs or serious narration." },
  { id: "ballad", provider: "openai", label: "Ballad", tone: "Warm, expressive, and story-driven; ideal for emotional brand storytelling." },
  { id: "cedar", provider: "openai", label: "Cedar", tone: "Warm, assured, and polished; useful for premium marketing narration." },
  { id: "coral", provider: "openai", label: "Coral", tone: "Bright, upbeat, and friendly; good for consumer products and energetic launches." },
  { id: "echo", provider: "openai", label: "Echo", tone: "Crisp, precise, and articulate; strong for specs and step-by-step instructions." },
  { id: "fable", provider: "openai", label: "Fable", tone: "Soft, imaginative, and inviting; good for lifestyle or creative brand tone." },
  { id: "marin", provider: "openai", label: "Marin", tone: "Clear, natural, and conversational; approachable for everyday explainers." },
  { id: "nova", provider: "openai", label: "Nova", tone: "Clear, confident, and modern; strong for premium showcases." },
  { id: "onyx", provider: "openai", label: "Onyx", tone: "Deep, authoritative, and bold; best for enterprise or high-impact announcements." },
  { id: "sage", provider: "openai", label: "Sage", tone: "Measured, thoughtful, and calm; fits health, education, or wellness." },
  { id: "shimmer", provider: "openai", label: "Shimmer", tone: "Light, lively, and optimistic; good for social-first promos." },
  { id: "verse", provider: "openai", label: "Verse", tone: "Dynamic and expressive; strong for varied pacing and attention-grabbing hooks." },
];

export const GEMINI_TTS_VOICES: VoiceProfile[] = [
  { id: "Aoede", provider: "gemini", label: "Aoede", tone: "Breezy, conversational, and intelligent." },
  { id: "Callirrhoe", provider: "gemini", label: "Callirrhoe", tone: "Easy-going, clear, and articulate." },
  { id: "Charon", provider: "gemini", label: "Charon", tone: "Informative, calm, and assured." },
  { id: "Fenrir", provider: "gemini", label: "Fenrir", tone: "Excitable, warm, and approachable." },
  { id: "Kore", provider: "gemini", label: "Kore", tone: "Firm, neutral, and professional." },
  { id: "Leda", provider: "gemini", label: "Leda", tone: "Youthful, professional, and composed." },
  { id: "Orus", provider: "gemini", label: "Orus", tone: "Firm, mature, and resonant." },
  { id: "Puck", provider: "gemini", label: "Puck", tone: "Upbeat, friendly, and energetic." },
  { id: "Zephyr", provider: "gemini", label: "Zephyr", tone: "Bright, perky, and enthusiastic." },
];

export const ALL_TTS_VOICES = [...OPENAI_TTS_VOICES, ...GEMINI_TTS_VOICES];

