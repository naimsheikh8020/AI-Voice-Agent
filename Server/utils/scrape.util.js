
import axios from "axios";
import * as cheerio from "cheerio";

const MAX_CONTENT_LENGTH = 10000;

/**
 * Primary: Jina Reader
 * Fallback: Axios + Cheerio
 */
export async function scrapeWebsite(url) {
  validateUrl(url);

  // 1. Jina Reader
  try {
    const jinaUrl = `https://r.jina.ai/${url}`;

    const { data } = await axios.get(jinaUrl, {
      timeout: 20000,
      responseType: "text",
      maxContentLength: 2 * 1024 * 1024,
      headers: {
        Accept: "text/plain",
        "User-Agent": "TrivexaAI-KnowledgeBot/1.0",
      },
    });

    const markdown =
      typeof data === "string" ? data : String(data ?? "");

    if (markdown.trim().length > 100) {
      const titleMatch = markdown.match(/^Title:\s*(.+)$/m);

      const cleanedContent = cleanMarkdown(markdown);

      if (cleanedContent.length > 50) {
        return {
          title:
            titleMatch?.[1]?.trim() ||
            new URL(url).hostname,

          content: cleanedContent.slice(0, MAX_CONTENT_LENGTH),
          sourceUrl: url,
          sourceType: "website",
          scraper: "jina",
        };
      }
    }
  } catch (err) {
    console.warn(
      "[scrape] Jina failed, using Cheerio:",
      err.message
    );
  }

  // 2. Axios + Cheerio fallback
  try {
    const { data: html } = await axios.get(url, {
      timeout: 15000,
      maxRedirects: 5,
      maxContentLength: 2 * 1024 * 1024,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml",
      },
    });

    const $ = cheerio.load(html);

    // Remove unnecessary elements
    $(
      "script, style, noscript, iframe, svg, nav, " +
      "form, button, input, select, textarea"
    ).remove();

    // Prefer meaningful page content
    let root = $("main, article").first();

    if (!root.length) {
      root = $("body");
    }

    const title =
      $("title").first().text().trim() ||
      $("h1").first().text().trim() ||
      new URL(url).hostname;

    const blocks = [];

    root.find("h1, h2, h3, h4, p, li").each((_, el) => {
      const tag = el.tagName.toLowerCase();

      const text = $(el)
        .text()
        .replace(/\s+/g, " ")
        .trim();

      if (text.length < 20) return;

      blocks.push(
        tag.startsWith("h")
          ? `${"#".repeat(Number(tag[1]))} ${text}`
          : text
      );
    });

    const content = cleanText(blocks.join("\n\n"));

    if (!content) {
      throw new Error("No readable content found");
    }

    return {
      title,
      content: content.slice(0, MAX_CONTENT_LENGTH),
      sourceUrl: url,
      sourceType: "website",
      scraper: "cheerio",
    };
  } catch (err) {
    console.error("[scrape] Both scraping methods failed:", err.message);
    throw new Error("Could not extract readable website content");
  }
}

/**
 * Clean Jina Markdown
 */
function cleanMarkdown(markdown) {
  let content = markdown;

  // Remove Jina metadata
  content = content
    .replace(/^Title:.*$/m, "")
    .replace(/^URL Source:.*$/m, "")
    .replace(/^Markdown Content:\s*$/m, "");

  // Keep image descriptions, remove image URLs
  content = content.replace(
    /!\[([^\]]*)\]\([^)]+\)/g,
    "$1"
  );

  // Keep readable link text instead of long URLs
  content = content.replace(
    /\[([^\]]+)\]\((?:https?:\/\/)[^)]+\)/g,
    "$1"
  );

  // Remove empty links
  content = content.replace(
    /\[\s*\]\([^)]+\)/g,
    ""
  );

  return cleanText(content);
}

/**
 * Normalize and remove duplicate content
 */
function cleanText(content) {
  const lines = content
    .replace(/\r\n?/g, "\n")
    .split("\n");

  const seen = new Set();
  const cleaned = [];

  for (const line of lines) {
    const text = line.trim();

    if (!text) {
      if (cleaned.length && cleaned.at(-1) !== "") {
        cleaned.push("");
      }
      continue;
    }

    // Normalize for duplicate comparison
    const normalized = text
      .toLowerCase()
      .replace(/\s+/g, " ");

    if (seen.has(normalized)) continue;

    seen.add(normalized);
    cleaned.push(text);
  }

  return cleaned
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/**
 * Basic URL validation
 */
function validateUrl(url) {
  try {
    const parsed = new URL(url);

    if (!["http:", "https:"].includes(parsed.protocol)) {
      throw new Error("Invalid protocol");
    }

    if (
      !parsed.hostname ||
      parsed.username ||
      parsed.password
    ) {
      throw new Error("Invalid hostname or credentials");
    }
  } catch {
    throw new Error("Invalid URL");
  }
}
