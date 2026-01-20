
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { TRANSLATIONS, MANNA_VERSES, BIBLE_BOOKS } from "../constants";
import { TriviaQuestion } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

// Simple In-memory cache to boost performance
const responseCache = new Map<string, any>();

const getCacheKey = (method: string, params: any) => `${method}_${JSON.stringify(params)}`;

const safeModelCall = async (modelName: string, prompt: string, fallback: any, config?: any) => {
  const cacheKey = getCacheKey('safeModelCall', { modelName, prompt });
  if (responseCache.has(cacheKey)) return responseCache.get(cacheKey);

  if (!process.env.API_KEY) return fallback;
  
  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: config || { temperature: 0.7, topP: 0.95 }
    });
    const text = response.text || fallback;
    responseCache.set(cacheKey, text);
    return text;
  } catch (error) {
    console.error("Gemini Error, falling back to local engine:", error);
    return fallback;
  }
};

export const gemini = {
  // ... (keeping other existing methods for brevity, only updating generateSpeech logic)
  processProfileUpdate: async (request: string, currentProfile: any) => {
    const prompt = `Based on this request: "${request}", return a JSON object with: 
    { "font_size": "string (14-32)", "notification_frequency": "string (low/medium/high)" }. 
    Current profile: ${JSON.stringify(currentProfile.settings)}`;
    
    try {
      const res = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: { responseMimeType: 'application/json' }
      });
      return JSON.parse(res.text || "{}");
    } catch (e) {
      return { preferences: { font_size: "18", notification_frequency: "medium" } };
    }
  },

  fetchDailyManna: async (lang: string) => {
    const cacheKey = getCacheKey('fetchDailyManna', lang);
    if (responseCache.has(cacheKey)) return responseCache.get(cacheKey);

    const prompt = `Generate a daily Bible verse blessing in ${lang === 'ar' ? 'Arabic' : 'English'}. 
    Return JSON: { "verse": "text", "reference": "book chapter:verse", "whisper": "short spiritual encouragement" }`;
    
    try {
      const res = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: { responseMimeType: 'application/json' }
      });
      const data = JSON.parse(res.text);
      responseCache.set(cacheKey, data);
      return data;
    } catch (e) {
      const randomIndex = Math.floor(Math.random() * MANNA_VERSES.length);
      const v = MANNA_VERSES[randomIndex];
      return { ...v, whisper: lang === 'ar' ? "الله معك دائماً." : "God is always with you." };
    }
  },

  analyzeSpiritualGoal: async (goal: string, lang: string) => {
    const prompt = `Analyze this spiritual goal: "${goal}". Return JSON: { "user_category": "title", "primary_focus": "objective", "recommended_tags": ["tag1", "tag2"], "welcome_message": "inspiring message" } in ${lang}.`;
    
    try {
      const res = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: { responseMimeType: 'application/json' }
      });
      return JSON.parse(res.text);
    } catch (e) {
      return { user_category: "Seeker", primary_focus: "Growth", recommended_tags: ["Peace"], welcome_message: "Welcome!" };
    }
  },

  fetchBibleChapter: async (query: string, lang: string, translation: string) => {
    const prompt = `Retrieve the full text for Bible passage: "${query}" in ${lang} (${translation} style). 
    Format each verse as **number)** verse text. Include a line break between verses.`;
    
    const fallback = lang === 'ar' ? "**1)** فِي الْبَدْءِ كَانَ الْكَلِمَةُ..." : "**1)** In the beginning was the Word...";
    return await safeModelCall('gemini-3-flash-preview', prompt, fallback);
  },

  spiritualSearch: async (query: string, lang: string) => {
    const cacheKey = getCacheKey('spiritualSearch', { query, lang });
    if (responseCache.has(cacheKey)) return responseCache.get(cacheKey);

    const prompt = `Find 3 Bible verses that address this feeling or situation: "${query}". 
    Return JSON Array of: { "verse": "text", "reference": "ref", "explanation": "why this helps" } in ${lang}.`;
    
    try {
      const res = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: { responseMimeType: 'application/json' }
      });
      const data = JSON.parse(res.text);
      responseCache.set(cacheKey, data);
      return data;
    } catch (e) {
      return MANNA_VERSES.slice(0, 3).map(v => ({ ...v, explanation: "Comforting words." }));
    }
  },

  analyzeSpiritualIntent: async (userInput: string, lang: string) => {
    const prompt = `User feels: "${userInput}". Analyze spiritual state and give a verse. 
    Return JSON: { "suggested_emotion": "word", "verse": "text", "reference": "ref", "brief_message": "comfort" } in ${lang}.`;
    
    try {
      const res = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: { responseMimeType: 'application/json' }
      });
      return JSON.parse(res.text);
    } catch (e) {
      return { suggested_emotion: "Peace", verse: MANNA_VERSES[0].text, reference: MANNA_VERSES[0].reference, brief_message: "God is peace." };
    }
  },

  generateSmartInsight: async (history: string[], lang: string) => {
    const cacheKey = getCacheKey('generateSmartInsight', { history: history.slice(0, 5), lang });
    if (responseCache.has(cacheKey)) return responseCache.get(cacheKey);

    const prompt = `Based on this activity history: ${history.join(", ")}. 
    Generate a deep spiritual insight. Return JSON: { "user_current_interest": "topic", "notification_title": "title", "notification_body": "body", "relevance_score": 10 } in ${lang}.`;
    
    try {
      const res = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: prompt,
        config: { responseMimeType: 'application/json' }
      });
      const data = JSON.parse(res.text);
      responseCache.set(cacheKey, data);
      return data;
    } catch (e) {
      return { user_current_interest: "Faith", notification_title: "Daily Light", notification_body: "Keep seeking the truth.", relevance_score: 9 };
    }
  },

  askTheologian: async (prompt: string, denomination: string, lang: string, mode: string) => {
    const systemInstruction = `You are a highly educated ${denomination} theologian and spiritual guide. 
    Mode: ${mode}. Language: ${lang}. Provide accurate, compassionate, and orthodox answers.`;
    
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: prompt,
        config: { systemInstruction }
      });
      return { text: response.text, sources: [] };
    } catch (e) {
      return { text: lang === 'ar' ? "عذراً، المحرك تحت الصيانة. الله يحبك." : "Sorry, our engine is under maintenance. God loves you.", sources: [] };
    }
  },

  explainRitesTerm: async (term: string, lang: string) => {
    const cacheKey = getCacheKey('explainRitesTerm', { term, lang });
    if (responseCache.has(cacheKey)) return responseCache.get(cacheKey);

    const prompt = `Explain the liturgical term: "${term}". 
    Return JSON: { "linguistic": "origin/root", "church": "how it is used in liturgy", "funFact": "interesting historical bit" } in ${lang}.`;
    
    try {
      const res = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: { responseMimeType: 'application/json' }
      });
      const data = JSON.parse(res.text);
      responseCache.set(cacheKey, data);
      return data;
    } catch (e) {
      return { linguistic: "Greek/Coptic", church: "Ancient practice", funFact: "Dates back to 4th Century." };
    }
  },

  fetchAgpeyaFullText: async (hourLabel: string, lang: string) => {
    const prompt = `Provide the full text for the Coptic Agpeya prayer of the ${hourLabel} in ${lang}. 
    Focus on accuracy and spiritual depth. Use Markdown bold for headings.`;
    return await safeModelCall('gemini-3-pro-preview', prompt, "Loading sacred text locally...");
  },

  fetchLiturgy: async (name: string, lang: string) => {
    const prompt = `Provide the full text of the Liturgy of ${name} in ${lang}. Accurate liturgical text only.`;
    return await safeModelCall('gemini-3-pro-preview', prompt, "Connecting to the altar...");
  },

  fetchSynaxarium: async (date: string, lang: string) => {
    const cacheKey = getCacheKey('fetchSynaxarium', { date, lang });
    if (responseCache.has(cacheKey)) return responseCache.get(cacheKey);

    const prompt = `Fetch the Coptic Synaxarium for: ${date}. 
    Return JSON Array: [{ "hero": "Name", "story": ["Point 1", "Point 2"], "strength": "Quality", "practice": "What to do today" }] in ${lang}.`;
    
    try {
      const res = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: prompt,
        config: { responseMimeType: 'application/json' }
      });
      const data = JSON.parse(res.text);
      responseCache.set(cacheKey, data);
      return data;
    } catch (e) {
      return [{ hero: "St. Mark", story: ["Evangelist of Egypt"], strength: "Zeal", practice: "Spread Love" }];
    }
  },

  getAdvice: async (state: string, lang: string) => {
    const prompt = `The user is feeling: "${state}". Provide short, powerful spiritual advice with a Bible verse. 
    In ${lang}, maximum 100 words.`;
    return await safeModelCall('gemini-3-flash-preview', prompt, "God is with you in this moment.");
  },

  generateTrivia: async (lang: string): Promise<TriviaQuestion[]> => {
    const prompt = `Generate 5 Bible trivia questions for kids. 
    Return JSON Array: [{ "question": "q", "options": ["a","b","c","d"], "correctAnswerIndex": 0, "explanation": "exp" }] in ${lang}.`;
    
    try {
      const res = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: { responseMimeType: 'application/json' }
      });
      return JSON.parse(res.text);
    } catch (e) {
      return [{ question: "Who built the ark?", options: ["Noah", "Moses", "Paul", "Peter"], correctAnswerIndex: 0, explanation: "Noah saved humanity." }];
    }
  },

  generateRiddle: async (lang: string) => {
    const prompt = `Generate a creative Bible riddle. Return JSON: { "riddle": "text", "answer": "text" } in ${lang}.`;
    
    try {
      const res = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: { responseMimeType: 'application/json' }
      });
      return JSON.parse(res.text);
    } catch (e) {
      return { riddle: "Smallest disciple?", answer: "John" };
    }
  },

  generateHighQualityArt: async (prompt: string, preset: string) => {
    try {
      const aiImg = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
      const response = await aiImg.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: `A sacred, high-quality Christian art in ${preset} style showing: ${prompt}. Majestic and divine.`,
      });
      
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
      return "https://images.unsplash.com/photo-1544427920-c49ccfb85579?q=80&w=1000&auto=format&fit=crop";
    } catch (e) {
      return "https://images.unsplash.com/photo-1544427920-c49ccfb85579?q=80&w=1000&auto=format&fit=crop";
    }
  },

  transformImage: async (base64: string, prompt: string, mimeType: string) => {
    try {
      const aiImg = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
      const response = await aiImg.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            { inlineData: { data: base64, mimeType } },
            { text: `Re-imagine this image as sacred art: ${prompt}` }
          ]
        }
      });
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
      }
      return null;
    } catch (e) { return null; }
  },

  generateSpeech: async (text: string, voiceName: string) => {
    if (!process.env.API_KEY) return null;
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          },
        },
      });
      return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data || null;
    } catch (e) {
      console.error("TTS Generation Error", e);
      return null;
    }
  },
};
