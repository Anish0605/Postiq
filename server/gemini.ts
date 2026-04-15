import { GoogleGenerativeAI } from "@google/generative-ai";

if (!process.env.GEMINI_API_KEY) {
  console.error("❌ GEMINI_API_KEY is not set in secrets.");
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

// Default model — gemini-1.5-flash is stable and fast on the public API
const DEFAULT_MODEL = "gemini-1.5-flash";

export async function generateWithGemini(
  prompt: string,
  modelName: string = DEFAULT_MODEL
): Promise<string> {
  const model = genAI.getGenerativeModel({ model: modelName });
  const result = await model.generateContent(prompt);
  return result.response.text();
}

export async function testGemini(): Promise<void> {
  try {
    console.log("🤖 Testing Gemini connection...");
    const reply = await generateWithGemini("Say 'Gemini Connected!' and nothing else.");
    console.log(`✅ Gemini Connected! Response: "${reply.trim()}"`);
  } catch (error: any) {
    if (error?.message?.includes("API_KEY_INVALID") || error?.message?.includes("API key")) {
      console.error("❌ Gemini: Invalid API key. Check your GEMINI_API_KEY secret.");
    } else if (error?.message?.includes("not found") || error?.message?.includes("404")) {
      console.error("❌ Gemini: Model not found. Check the model name.");
    } else {
      console.error("❌ Gemini test failed:", error?.message ?? error);
    }
  }
}