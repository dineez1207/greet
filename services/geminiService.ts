import { GoogleGenAI } from "@google/genai";
import { GreetingType } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const detectGreetingType = async (message: string): Promise<GreetingType> => {
  if (!apiKey) {
    console.warn("No API Key provided, defaulting to Others");
    return GreetingType.OTHERS;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze the following greeting message and categorize it into exactly one of these categories: "Birthday", "Anniversary", "Congratulations", "Others".
      
      Rules:
      - "birthday", "HBD", "bday" -> Birthday
      - "anniversary" -> Anniversary
      - "congrats", "congratulations" -> Congratulations
      - Default -> Others
      
      Message: "${message}"
      
      Return ONLY the category name.`,
    });
    
    const text = response.text?.trim();
    
    switch (text) {
      case 'Birthday': return GreetingType.BIRTHDAY;
      case 'Anniversary': return GreetingType.ANNIVERSARY;
      case 'Congratulations': return GreetingType.CONGRATULATIONS;
      default: return GreetingType.OTHERS;
    }
  } catch (error) {
    console.error("Gemini detection failed", error);
    return GreetingType.OTHERS;
  }
};

export const translateText = async (text: string, targetLanguage: string): Promise<string> => {
  if (!apiKey || targetLanguage === 'English') return text;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `You are an expert linguistic translator. Translate the following greeting message to ${targetLanguage}. 
      Ensure the translation is accurate, natural-sounding, and culturally appropriate.
      For languages like Tamil, Hindi, Arabic, etc., use the native script (not transliteration).
      Return ONLY the translated text. Do not add markdown, quotes, or explanations.
      
      Message: "${text}"`,
    });
    return response.text?.trim() || text;
  } catch (error) {
    console.error("Translation failed", error);
    return text;
  }
};

export const generateGreetingCard = async (originalMessage: string, displayMessage: string, type: GreetingType, language: string = 'English'): Promise<string | null> => {
  if (!apiKey) return null;

  // We use the original message to derive the visual theme, ensuring the image matches the context specifically.
  // We use the displayMessage (potentially translated) for the text overlay.
  // We explicitly mention the language to ensure correct character rendering (especially for scripts like Tamil/Hindi).
  // switching to gemini-3-pro-image-preview for better text rendering support.
  
  const prompt = `A beautiful, artistic greeting card. 
  Background style: Create a visual theme that perfectly matches the mood and objects mentioned in this text: "${originalMessage}". If no objects are mentioned, use a theme appropriate for ${type}.
  The text "${displayMessage}" is written beautifully in the center using elegant, readable calligraphy.
  The text must be legible and correctly spelled in ${language} language script.
  At the very bottom in small text: "Generated using Srargly Greetings".
  High resolution, photorealistic, cinematic lighting.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [{ text: prompt }],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image generation failed", error);
    return null;
  }
};