import { generateWithGemini } from "./gemini";
import { log } from "./logger";

export interface MatchScoreResult {
  skillMatch: number;
  experienceMatch: number;
  roleAlignment: number;
  locationFit: number;
  seniorityFit: number;
  finalScore: number;
  label: string;
  reason: string;
}

function assignLabel(score: number): string {
  if (score >= 90) return "Excellent Match";
  if (score >= 80) return "High Match";
  if (score >= 65) return "Moderate Match";
  return "Low Match";
}

export async function scoreJobMatch(
  candidateProfile: string,
  jobDescription: string
): Promise<MatchScoreResult> {
  const prompt = `You are a job matching AI. Compare the candidate profile against the job description and return a JSON object with scores from 0-100 for each dimension.

Candidate Profile:
${candidateProfile}

Job Description:
${jobDescription}

Return ONLY a valid JSON object with this exact structure (no markdown, no extra text):
{
  "skillMatch": <number 0-100>,
  "experienceMatch": <number 0-100>,
  "roleAlignment": <number 0-100>,
  "locationFit": <number 0-100>,
  "seniorityFit": <number 0-100>,
  "reason": "<brief explanation of the match>"
}`;

  let rawText = "";
  try {
    rawText = await generateWithGemini(prompt);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    log(`Gemini API error: ${message}`, "jobMatcher");
    throw new Error(`Gemini API call failed: ${message}`);
  }

  let parsed: {
    skillMatch: number;
    experienceMatch: number;
    roleAlignment: number;
    locationFit: number;
    seniorityFit: number;
    reason: string;
  };

  try {
    const cleaned = rawText.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    parsed = JSON.parse(cleaned);
  } catch (err) {
    log(`Gemini JSON parse failure. Raw response: ${rawText}`, "jobMatcher");
    throw new Error(`Failed to parse Gemini response as JSON: ${rawText.slice(0, 200)}`);
  }

  const { skillMatch, experienceMatch, roleAlignment, locationFit, seniorityFit, reason } = parsed;

  const finalScore = Math.round(
    skillMatch * 0.4 +
    experienceMatch * 0.25 +
    roleAlignment * 0.15 +
    locationFit * 0.1 +
    seniorityFit * 0.1
  );

  const label = assignLabel(finalScore);

  log(`scoreJobMatch complete: finalScore=${finalScore} label="${label}"`, "jobMatcher");

  return {
    skillMatch,
    experienceMatch,
    roleAlignment,
    locationFit,
    seniorityFit,
    finalScore,
    label,
    reason,
  };
}

export const DUMMY_CANDIDATE_PROFILE = `
Name: Alex Johnson
Skills: React, TypeScript, Node.js, PostgreSQL, Docker, AWS, Python, REST APIs
Experience: 5 years of full-stack software development
Current Role: Senior Software Engineer
Location: Remote
Education: B.Sc. Computer Science
Seniority: Senior
`.trim();

export const DUMMY_JOB_DESCRIPTION = `
Job Title: Senior Full-Stack Engineer
Company: InnovateTech
Location: Remote
Requirements:
- 4+ years of experience in full-stack development
- Proficiency in React, TypeScript, and Node.js
- Experience with cloud platforms (AWS or GCP)
- Strong understanding of databases (PostgreSQL preferred)
- Ability to work independently in a remote environment
Seniority: Senior
`.trim();
