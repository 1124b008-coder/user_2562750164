
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY is not set. Using a mock service.");
}

const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

export const analyzeDream = async (dreamPrompt: string): Promise<string> => {
    if (!ai) {
        return new Promise(resolve => setTimeout(() => resolve(
            "This is a mock analysis because the API key is not configured. The dream appears to be about flying over a crystal city, which often symbolizes a feeling of freedom, perspective, and clarity. The 'crystal' nature of the city could represent fragility or a sense of awe and wonder. Exploring these feelings might reveal insights into your current state of mind regarding personal achievements and aspirations."
        ), 1500));
    }

    try {
        const systemInstruction = "You are a dream interpreter with a deep understanding of psychology, symbolism, and mythology. Your tone is insightful, empathetic, and gentle. Analyze the following dream description, providing a psychological interpretation of its symbols, themes, and potential meanings for the user's self-reflection. Do not give medical advice. Format your response using markdown for readability.";
        
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Here is a dream to analyze: "${dreamPrompt}"`,
            config: {
                systemInstruction: systemInstruction,
            },
        });
        
        return response.text;
    } catch (error) {
        console.error("Error analyzing dream with Gemini API:", error);
        return "There was an error analyzing your dream. The model may be temporarily unavailable. Please try again later.";
    }
};
