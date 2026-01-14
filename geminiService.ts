
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const analyzeFigmaDesign = async (imageData: string) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          {
            text: "You are a professional UX/UI engineer specialized in Smartwatch interfaces. Analyze this Figma screenshot and provide: 1. A summary of the UI layout. 2. Key interaction points that should trigger haptic feedback. 3. Suggestions for improving the watch experience. 4. A list of colors used (hex codes). Return as structured text."
          },
          {
            inlineData: {
              mimeType: 'image/png',
              data: imageData.split(',')[1],
            },
          },
        ]
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Error analyzing image. Please ensure your API key is valid.";
  }
};
