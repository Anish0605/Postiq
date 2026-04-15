import axios from "axios";
import * as cheerio from "cheerio";
import { log } from "../logger";
import type { ScrapedJob } from "./index";

export async function scrapeIndeed(keyword: string): Promise<ScrapedJob[]> {
  const jobs: ScrapedJob[] = [];

  try {
    const encodedKeyword = encodeURIComponent(keyword);
    const url = `https://in.indeed.com/jobs?q=${encodedKeyword}&l=India`;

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

    $(".job_seen_beacon, .resultContent, .jobsearch-ResultsList > li").each((_, el) => {
      const title = $(el).find('[data-testid="job-title"] span, .jobTitle span, h2.jobTitle a span').first().text().trim();
      const company = $(el).find('[data-testid="company-name"], .companyName').first().text().trim();
      const location = $(el).find('[data-testid="text-location"], .companyLocation').first().text().trim();
      const linkEl = $(el).find('a[data-jk], h2.jobTitle a').first();
      const href = linkEl.attr("href") || "";
      const link = href.startsWith("http") ? href : `https://in.indeed.com${href}`;

      if (title && company && link) {
        jobs.push({
          title,
          company,
          location: location || "India",
          link: link.split("?")[0],
          source: "Indeed",
          sourcePriority: 2,
          keywordUsed: keyword,
        });
      }
    });

    log(`Indeed scraper: found ${jobs.length} jobs for "${keyword}"`, "scraper");
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    log(`Indeed scraper failed for "${keyword}": ${message}`, "scraper");
  }

  return jobs;
}
