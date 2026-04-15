import type { Express } from "express";
import type { Server } from "http";
import { scrapeAllJobs, saveJobsToFirestore } from "./scrapers/index";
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

  return httpServer;
}
