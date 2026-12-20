import {
  scrapeAndSaveKnowledge,
  saveScrapedKnowledge,
  saveManualKnowledge,
  updateKnowledgeEntry,
  deleteKnowledge,
} from "../../services/knowledge/knowledge.service.js";
import { scrapeWebsite } from "../../utils/scrape.util.js";

export async function scrapeKnowledge(req, res, next) {
  try {
    const userId = req.user?.id ?? req.user?._id ?? req.userId;
    const result = await scrapeAndSaveKnowledge(userId, req.body);
    res.status(200).json({
      success: true,
      message: result.updated
        ? "Existing page updated with fresh content"
        : "Website scraped and saved to knowledge base",
      ...result,
    });
  } catch (error) {
    next(error);
  }
}

export async function previewScrape(req, res, next) {
  try {
    const { url } = req.body;
    if (!url || typeof url !== "string") {
      return res.status(400).json({ success: false, message: "URL is required" });
    }
    const scraped = await scrapeWebsite(url.trim());
    res.status(200).json({
      success: true,
      message: "Website scraped. Review and save.",
      preview: {
        title: scraped.title,
        content: scraped.content,
        sourceUrl: scraped.sourceUrl,
        sourceType: scraped.sourceType ?? "website",
        scraper: scraped.scraper,
      },
    });
  } catch (error) {
    next(error);
  }
}

export async function saveScrapedKnowledgeController(req, res, next) {
  try {
    const userId = req.user?.id ?? req.user?._id ?? req.userId;
    const result = await saveScrapedKnowledge(userId, req.body);
    res.status(200).json({
      success: true,
      message: "Knowledge saved",
      ...result,
    });
  } catch (error) {
    next(error);
  }
}

export async function createManualKnowledge(req, res, next) {
  try {
    const userId = req.user?.id ?? req.user?._id ?? req.userId;
    const result = await saveManualKnowledge(userId, req.body);
    res.status(200).json({
      success: true,
      message: "Knowledge entry saved",
      ...result,
    });
  } catch (error) {
    next(error);
  }
}

export async function updateKnowledge(req, res, next) {
  try {
    const userId = req.user?.id ?? req.user?._id ?? req.userId;
    const result = await updateKnowledgeEntry(userId, req.params.id, req.body);
    res.status(200).json({
      success: true,
      message: "Knowledge updated",
      ...result,
    });
  } catch (error) {
    next(error);
  }
}

export async function removeKnowledge(req, res, next) {
  try {
    const userId = req.user?.id ?? req.user?._id ?? req.userId;
    const result = await deleteKnowledge(userId, req.params.id);
    res.status(200).json({
      success: true,
      message: "Knowledge entry deleted",
      ...result,
    });
  } catch (error) {
    next(error);
  }
}