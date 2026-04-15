import { generateWithGemini } from "./gemini";

// Fast, cost-effective model for everyday content tasks
const FLASH_MODEL = "gemini-3.1-flash-lite-preview";

// Powerful model for complex reasoning tasks
const PRO_MODEL = "gemini-3.1-pro-preview";

// Tasks routed to the fast Flash model
export const FLASH_TASKS = [
  "rephrase",
  "hook",
  "formatter",
  "telegram_summary",
  "content",
] as const;

// Tasks routed to the powerful Pro model
export const PRO_TASKS = [
  "resume_match",
  "job_analysis",
  "career_advice",
  "resume_review",
] as const;

export type FlashTask = typeof FLASH_TASKS[number];
export type ProTask = typeof PRO_TASKS[number];
export type AITask = FlashTask | ProTask;

function resolveModel(taskType: string): { model: string; tier: string } {
  if ((FLASH_TASKS as readonly string[]).includes(taskType)) {
    return { model: FLASH_MODEL, tier: "flash" };
  }
  if ((PRO_TASKS as readonly string[]).includes(taskType)) {
    return { model: PRO_MODEL, tier: "pro" };
  }
  // Unknown task → default to flash
  return { model: FLASH_MODEL, tier: "flash (default)" };
}

const FALLBACK_MODEL = "gemini-3-flash-preview";

export async function aiRouter(taskType: string, prompt: string): Promise<string> {
  const { model, tier } = resolveModel(taskType);
  console.log(`🤖 aiRouter: task="${taskType}" → model=${model} (${tier})`);
  try {
    return await generateWithGemini(prompt, model);
  } catch (err: any) {
    console.warn(`⚠️  Model "${model}" failed (${err?.message ?? err}). Falling back to ${FALLBACK_MODEL}...`);
    return generateWithGemini(prompt, FALLBACK_MODEL);
  }
}