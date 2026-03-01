import { GoogleGenAI, Type } from "@google/genai";
import { AIAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getBusinessAdvice(
  location: { lat: number; lng: number },
  surroundingShops: any[],
  demandGrowth: number,
  competitionLevel: number
): Promise<AIAnalysis> {
  const prompt = `
    Analyze this business location for a Digital Twin simulation:
    - Coordinates: ${location.lat}, ${location.lng}
    - Surrounding Shops: ${JSON.stringify(surroundingShops)}
    - User-defined Demand Growth: ${demandGrowth}%
    - User-defined Competition Level: ${competitionLevel}%

    Based on this data, recommend the best business type to open here.
    Provide a realistic budget range, classify competition level, predict expected monthly revenue, and a confidence score (0-100).
    Also, write a clear, human-readable strategy paragraph explaining how to start, steps to follow, and expected outcomes.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          recommendedType: { type: Type.STRING },
          budgetRange: { type: Type.STRING },
          competitionLevel: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
          expectedRevenue: { type: Type.STRING },
          confidenceScore: { type: Type.NUMBER },
          strategy: { type: Type.STRING },
        },
        required: ["recommendedType", "budgetRange", "competitionLevel", "expectedRevenue", "confidenceScore", "strategy"],
      },
    },
  });

  return JSON.parse(response.text);
}
