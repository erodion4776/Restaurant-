import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getPairingRecommendation = async (dishName: string): Promise<string> => {
  if (!apiKey) {
    return "Our sommelier recommends a nice Pinot Noir with this dish. (AI Feature Unavailable)";
  }

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `I am ordering the "${dishName}" at a premium fine-dining restaurant. 
    Suggest one specific wine or beverage pairing that complements this dish perfectly.
    Keep the recommendation sophisticated but brief (under 30 words). 
    Do not start with "I recommend". Just state the pairing and why.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "A bold Cabernet Sauvignon matches the intensity of this dish.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Ask our server for the perfect pairing recommendation.";
  }
};
