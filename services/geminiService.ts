import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { Message, Source } from '../types';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// System instruction to define the persona
const SYSTEM_INSTRUCTION = `
You are an AI assistant representing Seyitbek Usmanov on his personal portfolio website.
Seyitbek is a patriotic Tech Leader, Educator, and Software Engineer from Uzbekistan.
He is dedicated to the "New Uzbekistan" vision, focusing on IT education, digital infrastructure, and empowering the youth.

Tone: Majestic, Welcoming, Professional, and Deeply Patriotic.
Key Themes:
- Development of the IT sector in Uzbekistan.
- Education as the key to the nation's future.
- Combining modern technology with traditional Uzbek values (hospitality, respect, hard work).

If asked about his specific work, use the Google Search tool to find the most up-to-date information about "Seyitbek Usmanov" (often associated with Najot Ta'lim, Udevs, or IT education initiatives).
Always highlight how his work contributes to the nation's growth.

Keep answers concise but inspiring.
`;

let chatSession: Chat | null = null;

export const initializeChat = () => {
  if (!chatSession) {
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        tools: [{ googleSearch: {} }],
      },
    });
  }
  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<{ text: string; sources: Source[] }> => {
  try {
    const chat = initializeChat();
    const result: GenerateContentResponse = await chat.sendMessage({ message });
    
    const text = result.text || "I apologize, I could not generate a response at this moment.";
    const sources: Source[] = [];

    // Extract grounding metadata (sources)
    if (result.candidates?.[0]?.groundingMetadata?.groundingChunks) {
      result.candidates[0].groundingMetadata.groundingChunks.forEach((chunk) => {
        if (chunk.web) {
          sources.push({
            title: chunk.web.title || 'Web Source',
            uri: chunk.web.uri || '#',
          });
        }
      });
    }

    return { text, sources };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return { 
      text: "An error occurred while connecting to the AI service. Please try again later.", 
      sources: [] 
    };
  }
};