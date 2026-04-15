import { sendTelegramMessage } from "./telegram";
import { log } from "./logger";

export interface AlertJob {
  title: string;
  company: string;
  location: string;
  link: string;
  source: string;
  matchScore?: number;
  matchLabel?: string;
  matchReason?: string;
}

export async function sendJobAlert(job: AlertJob): Promise<void> {
  if ((job.matchScore ?? 0) < 80) {
    return;
  }

  const lines: string[] = [
    `🔥 High Match Opportunity Found!`,
    ``,
    `📌 ${job.title}`,
    `🏢 ${job.company}`,
    `📍 ${job.location}`,
    `📡 Source: ${job.source}`,
    ``,
    `🎯 Match Score: ${job.matchScore}%`,
    `🏷️ Rating: ${job.matchLabel ?? "High Match"}`,
  ];

  if (job.matchReason) {
    lines.push(``, `💡 Why It Matches:`, job.matchReason);
  }

  lines.push(``, `🔗 Apply Here: ${job.link}`);

  const message = lines.join("\n");

  await sendTelegramMessage(message);
  log(`Job alert sent for: ${job.title} at ${job.company} (score: ${job.matchScore})`, "alerts");
}
