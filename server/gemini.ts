import { GoogleGenerativeAI } from "@google/generative-ai";

if (!process.env.GEMINI_API_KEY) {
  console.error("❌ GEMINI_API_KEY is not set in secrets.");
} else {
  console.log("✅ Gemini ready (model: gemini-3.1-flash-lite-preview)");
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export const DEFAULT_MODEL = "gemini-3.1-flash-lite-preview";

export async function generateWithGemini(
  prompt: string,
  modelName: string = DEFAULT_MODEL
): Promise<string> {
  const model = genAI.getGenerativeModel({ model: modelName });
  const result = await model.generateContent(prompt);
  return result.response.text();
}