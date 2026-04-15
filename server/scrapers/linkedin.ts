import axios from "axios";
import * as cheerio from "cheerio";
import { log } from "../logger";
import type { ScrapedJob } from "./index";

export async function scrapeLinkedIn(keyword: string): Promise<ScrapedJob[]> {
  const jobs: ScrapedJob[] = [];

  try {
    const encodedKeyword = encodeURIComponent(keyword);
    const url = `https://www.linkedin.com/jobs/search/?keywords=${encodedKeyword}&location=India&f_TPR=r86400`;

    const response = await axios.get(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept-Language": "en-US,en;q=0.9",
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
      },
      timeout: 15000,
    });

    const $ = cheerio.load(response.data);

    $(".jobs-search__results-list li, .job-search-card").each((_, el) => {
      const title = $(el).find(".base-search-card__title, h3").first().text().trim();
      const company = $(el).find(".base-search-card__subtitle, h4").first().text().trim();
      const location = $(el).find(".job-search-card__location").first().text().trim();
      const link = $(el).find("a.base-card__full-link, a").first().attr("href") || "";

      if (title && company && link) {
        jobs.push({
          title,
          company,
          location: location || "India",
          link: link.split("?")[0],
          source: "LinkedIn",
          sourcePriority: 1,
          keywordUsed: keyword,
        });
      }
    });

    log(`LinkedIn scraper: found ${jobs.length} jobs for "${keyword}"`, "scraper");
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    log(`LinkedIn scraper failed for "${keyword}": ${message}`, "scraper");
  }

  return jobs;
}
