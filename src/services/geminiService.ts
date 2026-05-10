import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, Recommendation } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function getRecommendations(profile: UserProfile): Promise<Recommendation[]> {
  const prompt = `
    Analyze the following user profile and suggest 3-4 realistic income paths or business ventures.
    
    Skills: ${profile.skills.map(s => `${s.name} (${s.level})`).join(", ")}
    Interests: ${profile.interests.map(i => i.name).join(", ")}
    Availability: ${profile.availability}
    Goal: ${profile.goal}

    The suggestions should be highly relevant to their existing skills but can also leverage their interests. 
    Focus on "realistic" starts that don't require massive upfront capital unless they already have those skills.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              difficulty: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
              timeToReturn: { type: Type.STRING },
              potentialIncome: { type: Type.STRING },
              steps: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              requiredSkills: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ["id", "title", "description", "difficulty", "timeToReturn", "potentialIncome", "steps", "requiredSkills"]
          }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Gemini Error:", error);
    return [];
  }
}
