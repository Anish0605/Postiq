import crypto from "crypto";
import { db } from "../firebase";
import { log } from "../logger";
import { sendJobAlert } from "../alerts";
import { scrapeLinkedIn } from "./linkedin";
import { scrapeIndeed } from "./indeed";
import { scrapeNaukri } from "./naukri";

export interface ScrapedJob {
  title: string;
  company: string;
  location: string;
  link: string;
  source: string;
  sourcePriority: number;
  keywordUsed: string;
}

export interface StoredJob extends ScrapedJob {
  jobId: string;
  scrapedAt: Date;
  createdAt: Date;
  updatedAt: Date;
  processed: boolean;
  matchScore?: number;
}

export interface FirestoreWriteResult {
  saved: number;
  updated: number;
  failed: number;
}

function generateJobId(job: ScrapedJob): string {
  const raw = `${job.title}|${job.company}|${job.link}`;
  return crypto.createHash("sha256").update(raw).digest("hex").slice(0, 32);
}

export async function scrapeAllJobs(keyword: string): Promise<StoredJob[]> {
  const results = await Promise.allSettled([
    scrapeLinkedIn(keyword),
    scrapeIndeed(keyword),
    scrapeNaukri(keyword),
  ]);

  const allJobs: ScrapedJob[] = [];
  const sources = ["LinkedIn", "Indeed", "Naukri"];

  results.forEach((result, idx) => {
    if (result.status === "fulfilled") {
      allJobs.push(...result.value);
    } else {
      const reason = result.reason instanceof Error ? result.reason.message : String(result.reason);
      log(`${sources[idx]} scraper settled with rejection: ${reason}`, "scraper");
    }
  });

  const seen = new Set<string>();
  const deduped: StoredJob[] = [];

  for (const job of allJobs) {
    const jobId = generateJobId(job);
    if (!seen.has(jobId)) {
      seen.add(jobId);
      const now = new Date();
      deduped.push({
        ...job,
        jobId,
        scrapedAt: now,
        createdAt: now,
        updatedAt: now,
        processed: false,
      });
    }
  }

  log(`scrapeAllJobs: ${deduped.length} unique jobs after dedup (${allJobs.length} raw)`, "scraper");
  return deduped;
}

export async function saveJobsToFirestore(jobs: StoredJob[]): Promise<FirestoreWriteResult> {
  const collection = db.collection("jobs");
  let saved = 0;
  let updated = 0;
  let failed = 0;

  const saveResults = await Promise.allSettled(
    jobs.map(async (job) => {
      const docRef = collection.doc(job.jobId);
      const existing = await docRef.get();

      if (existing.exists) {
        await docRef.update({ updatedAt: new Date() });
        return "updated" as const;
      } else {
        await docRef.set({
          title: job.title,
          company: job.company,
          location: job.location,
          link: job.link,
          source: job.source,
          sourcePriority: job.sourcePriority,
          keywordUsed: job.keywordUsed,
          jobId: job.jobId,
          scrapedAt: job.scrapedAt,
          createdAt: job.createdAt,
          updatedAt: job.updatedAt,
          processed: false,
        });
        if ((job.matchScore ?? 0) >= 80) {
          await sendJobAlert(job);
        }
        return "saved" as const;
      }
    })
  );

  for (let i = 0; i < saveResults.length; i++) {
    const result = saveResults[i];
    if (result.status === "fulfilled") {
      if (result.value === "updated") {
        updated++;
      } else {
        saved++;
      }
    } else {
      failed++;
      const reason = result.reason instanceof Error ? result.reason.message : String(result.reason);
      log(`Failed to save job ${jobs[i].jobId} to Firestore: ${reason}`, "scraper");
    }
  }

  log(`saveJobsToFirestore: saved=${saved} updated=${updated} failed=${failed}`, "scraper");
  return { saved, updated, failed };
}
