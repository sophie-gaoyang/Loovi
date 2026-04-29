export interface TranslationLanguage {
  id: string;
  label: string;
  promptName: string;
}

export interface TranslationLanguageGroup {
  continent: string;
  options: TranslationLanguage[];
}

export const TRANSLATION_LANGUAGE_GROUPS: TranslationLanguageGroup[] = [
  {
    continent: "Africa",
    options: [
      { id: "sw", label: "Swahili", promptName: "Swahili" },
      { id: "am", label: "Amharic", promptName: "Amharic" },
      { id: "zu", label: "Zulu", promptName: "Zulu" },
      { id: "ha", label: "Hausa", promptName: "Hausa" },
      { id: "yo", label: "Yoruba", promptName: "Yoruba" },
      { id: "xh", label: "Xhosa", promptName: "Xhosa" },
      { id: "af", label: "Afrikaans", promptName: "Afrikaans" },
    ],
  },
  {
    continent: "Asia",
    options: [
      { id: "zh", label: "Mandarin Chinese", promptName: "Mandarin Chinese" },
      { id: "ja", label: "Japanese", promptName: "Japanese" },
      { id: "ko", label: "Korean", promptName: "Korean" },
      { id: "hi", label: "Hindi", promptName: "Hindi" },
      { id: "vi", label: "Vietnamese", promptName: "Vietnamese" },
      { id: "th", label: "Thai", promptName: "Thai" },
      { id: "id", label: "Indonesian", promptName: "Indonesian" },
      { id: "tl", label: "Tagalog (Filipino)", promptName: "Tagalog" },
      { id: "bn", label: "Bengali", promptName: "Bengali" },
      { id: "ur", label: "Urdu", promptName: "Urdu" },
      { id: "ar", label: "Arabic (Modern Standard)", promptName: "Modern Standard Arabic" },
      { id: "he", label: "Hebrew", promptName: "Hebrew" },
      { id: "tr", label: "Turkish", promptName: "Turkish" },
      { id: "fa", label: "Persian (Farsi)", promptName: "Persian (Farsi)" },
    ],
  },
  {
    continent: "Europe",
    options: [
      { id: "en-GB", label: "English (UK)", promptName: "British English" },
      { id: "fr", label: "French", promptName: "French" },
      { id: "de", label: "German", promptName: "German" },
      { id: "es-ES", label: "Spanish (Spain)", promptName: "European Spanish" },
      { id: "it", label: "Italian", promptName: "Italian" },
      { id: "pt-PT", label: "Portuguese (Portugal)", promptName: "European Portuguese" },
      { id: "pl", label: "Polish", promptName: "Polish" },
      { id: "ru", label: "Russian", promptName: "Russian" },
      { id: "uk", label: "Ukrainian", promptName: "Ukrainian" },
      { id: "nl", label: "Dutch", promptName: "Dutch" },
    ],
  },
  {
    continent: "North America",
    options: [
      { id: "en-US", label: "English (United States)", promptName: "American English" },
      { id: "es-MX", label: "Spanish (Mexico)", promptName: "Mexican Spanish" },
      { id: "fr-CA", label: "French (Canada)", promptName: "Canadian French" },
      { id: "ht", label: "Haitian Creole", promptName: "Haitian Creole" },
    ],
  },
  {
    continent: "South America",
    options: [
      { id: "pt-BR", label: "Portuguese (Brazil)", promptName: "Brazilian Portuguese" },
      { id: "es-AR", label: "Spanish (Argentina)", promptName: "Rioplatense Spanish (Argentina)" },
      { id: "qu", label: "Quechua", promptName: "Quechua" },
    ],
  },
  {
    continent: "Oceania",
    options: [
      { id: "en-AU", label: "English (Australia)", promptName: "Australian English" },
      { id: "mi", label: "Maori", promptName: "Maori" },
      { id: "fj", label: "Fijian", promptName: "Fijian" },
      { id: "sm", label: "Samoan", promptName: "Samoan" },
    ],
  },
];

export const DEFAULT_TRANSLATION_LANGUAGE_ID = "sw";

export function getTranslationPromptName(id: string) {
  for (const group of TRANSLATION_LANGUAGE_GROUPS) {
    const option = group.options.find((candidate) => candidate.id === id);
    if (option) return option.promptName || option.label;
  }
  return id;
}

