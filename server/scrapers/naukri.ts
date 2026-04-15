import axios from "axios";
import * as cheerio from "cheerio";
import { log } from "../logger";
import type { ScrapedJob } from "./index";

export async function scrapeNaukri(keyword: string): Promise<ScrapedJob[]> {
  const jobs: ScrapedJob[] = [];

  try {
    const slugKeyword = keyword.toLowerCase().replace(/\s+/g, "-");
    const url = `https://www.naukri.com/${slugKeyword}-jobs`;

    const response = await axios.get(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept-Language": "en-US,en;q=0.9",
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
        "AppId": "109",
        "SystemId": "Naukri",
      },
      timeout: 15000,
    });

    const $ = cheerio.load(response.data);

    $(".jobTuple, article.jobTupleCard, .srp-jobtuple-wrapper").each((_, el) => {
      const title = $(el).find(".title, a.title, .jobTitle").first().text().trim();
      const company = $(el).find(".companyInfo .subTitle, .comp-name").first().text().trim();
      const location = $(el).find(".locWdth, .loc, .jobTuple-location").first().text().trim();
      const link = $(el).find("a.title, a.jobTitle, a").first().attr("href") || "";

      if (title && company && link) {
        jobs.push({
          title,
          company,
          location: location || "India",
          link: link.split("?")[0],
          source: "Naukri",
          sourcePriority: 3,
          keywordUsed: keyword,
        });
      }
    });

    log(`Naukri scraper: found ${jobs.length} jobs for "${keyword}"`, "scraper");
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    log(`Naukri scraper failed for "${keyword}": ${message}`, "scraper");
  }

  return jobs;
}
