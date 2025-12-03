import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateTextContent = async (prompt: string, context: string): Promise<string> => {
  if (!process.env.API_KEY) {
    console.warn("API Key missing for Gemini");
    return "Please configure API_KEY to use AI features.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a helpful assistant for a QR code generator. 
      User context: ${context}.
      Task: ${prompt}.
      Keep it concise and ready to use in a form field. No markdown unless requested.`,
    });

    return response.text || '';
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating content. Please try again.";
  }
};
