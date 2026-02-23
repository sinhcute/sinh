
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  /**
   * Edits an image using the Gemini 2.5 Flash Image model.
   * We initialize the AI client inside the method to ensure it uses the latest API key from environment variables.
   */
  async editImage(base64Image: string, mimeType: string, prompt: string): Promise<string | null> {
    try {
      // Initialize GoogleGenAI with the API key from environment variables as required by guidelines.
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Image.split(',')[1], // Remove base64 data URL prefix
                mimeType: mimeType,
              },
            },
            {
              text: prompt,
            },
          ],
        },
      });

      if (!response.candidates?.[0]?.content?.parts) {
        return null;
      }

      for (const part of response.candidates[0].content.parts) {
        // Find the image part in the response
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
      
      return null;
    } catch (error) {
      console.error("Gemini Image Edit Error:", error);
      throw error;
    }
  }
}

export const geminiService = new GeminiService();
