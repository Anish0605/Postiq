import { sendTelegramMessage } from "./telegram";
import { log } from "./logger";

export interface AlertJob {
  title: string;
  company: string;
  location: string;
  link: string;
  source: string;
  matchScore?: number;
}

export async function sendJobAlert(job: AlertJob): Promise<void> {
  if ((job.matchScore ?? 0) < 80) {
    return;
  }

  const message = [
    `🎯 New Job Match (Score: ${job.matchScore})`,
    ``,
    `📌 ${job.title}`,
    `🏢 ${job.company}`,
    `📍 ${job.location}`,
    `🔗 ${job.link}`,
    `📡 Source: ${job.source}`,
  ].join("\n");

  await sendTelegramMessage(message);
  log(`Job alert sent for: ${job.title} at ${job.company} (score: ${job.matchScore})`, "alerts");
}
