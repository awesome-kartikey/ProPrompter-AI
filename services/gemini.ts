import { GoogleGenAI } from "@google/genai";
import { ScriptGenerationParams } from "../types";

const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

export const generateScript = async (params: ScriptGenerationParams): Promise<string> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please configure process.env.API_KEY.");
  }

  const prompt = `
    Write a teleprompter script about "${params.topic}".
    Tone: ${params.tone}.
    Length: ${params.length} (approx ${params.length === 'short' ? '100' : params.length === 'medium' ? '300' : '600'} words).
    
    Format the output in clean Markdown. 
    Use headers (#, ##) for sections.
    Use bold (**text**) for emphasis on words the speaker should stress.
    Do not include any "Here is your script" prefix, just the raw script content.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text || "# Error generating script.\nPlease try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return `# Error\nFailed to generate script: ${(error as Error).message}`;
  }
};