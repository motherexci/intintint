
import { GoogleGenAI, Type } from "@google/genai";
import { UploadedFile } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Analyzes a file list to estimate page counts.
 * Uses Pro model for better reasoning on multiple file types.
 */
export const analyzeDocuments = async (files: UploadedFile[]): Promise<{ pages: number; summary: string }> => {
  if (files.length === 0) return { pages: 0, summary: "" };

  const fallback = { pages: files.length, summary: "Basic estimation (AI skipped or timed out)." };

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); 

    const prompt = `Quickly estimate the total page count for this collection of files for a print shop order: ${files.map(f => f.name).join(', ')}. Return a JSON object with 'totalPages' (number) and 'summary' (string).`;

    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            totalPages: { type: Type.NUMBER },
            summary: { type: Type.STRING }
          },
          required: ["totalPages", "summary"]
        }
      }
    });

    clearTimeout(timeoutId);
    
    const data = JSON.parse(response.text);
    return {
      pages: data.totalPages || files.length,
      summary: data.summary || "Analysis complete."
    };
  } catch (error) {
    console.warn("Gemini Service Error:", error);
    return fallback;
  }
};
