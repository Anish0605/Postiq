import type { Express } from "express";
import type { Server } from "http";
import { scrapeAllJobs, saveJobsToFirestore } from "./scrapers/index";
import { scoreJobMatch, DUMMY_CANDIDATE_PROFILE, DUMMY_JOB_DESCRIPTION } from "./jobMatcher";
import { sendJobAlert } from "./alerts";
import { log } from "./logger";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/jobs/scan", async (req, res) => {
    try {
      const keyword = (req.query.keyword as string) || "developer";
      log(`GET /api/jobs/scan — keyword="${keyword}"`, "routes");

      const jobs = await scrapeAllJobs(keyword);
      const writeResult = await saveJobsToFirestore(jobs);

      log(
        `/api/jobs/scan complete — jobs=${jobs.length} saved=${writeResult.saved} updated=${writeResult.updated} failed=${writeResult.failed}`,
        "routes"
      );

      return res.json({
        success: true,
        totalJobs: jobs.length,
        jobs,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Internal server error during job scan";
      log(`/api/jobs/scan error: ${message}`, "routes");
      return res.status(500).json({
        success: false,
        message,
      });
    }
  });

  app.post("/api/test-match-score", async (req, res) => {
    try {
      log("POST /api/test-match-score — running scoreJobMatch with dummy data", "routes");
      const result = await scoreJobMatch(DUMMY_CANDIDATE_PROFILE, DUMMY_JOB_DESCRIPTION);
      return res.json({ success: true, result });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to score job match";
      log(`/api/test-match-score error: ${message}`, "routes");
      return res.status(500).json({ success: false, message });
    }
  });

  app.post("/api/test-alert", async (req, res) => {
    try {
      log("POST /api/test-alert — sending dummy Telegram alert", "routes");
      const dummyJob = {
        title: "Senior Full-Stack Engineer",
        company: "InnovateTech",
        location: "Remote",
        link: "https://example.com/jobs/senior-fullstack",
        source: "LinkedIn",
        matchScore: 95,
        matchLabel: "Excellent Match",
        matchReason:
          "Strong alignment across React, TypeScript, Node.js skills with 5 years of relevant experience at senior level.",
      };
      await sendJobAlert(dummyJob);
      return res.json({ success: true, message: "Telegram alert sent successfully." });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to send Telegram alert";
      log(`/api/test-alert error: ${message}`, "routes");
      return res.status(500).json({ success: false, message });
    }
  });

  return httpServer;
}
