import User from "../../Models/user.model.js";
import { AppError } from "../../errors/AppError.js";
import { scrapeWebsite } from "../../utils/scrape.util.js";

// ── SCRAPE + SAVE (one-step, legacy) ─────────────────────────
export async function scrapeAndSaveKnowledge(userId, { url, title, keywords } = {}) {
  if (!url || typeof url !== "string") {
    throw new AppError("URL is required", 400);
  }

  let scraped;
  try {
    scraped = await scrapeWebsite(url.trim());
  } catch (err) {
    throw new AppError(err.message || "Failed to scrape website", 400);
  }

  const user = await User.findById(userId);
  if (!user) throw new AppError("User not found", 404);
  if (user.knowledgeBase.length >= 200) {
    throw new AppError("Maximum 200 knowledge entries allowed", 400);
  }

  // Update existing entry with same sourceUrl
  const existing = user.knowledgeBase.find((e) => e.sourceUrl === scraped.sourceUrl);
  if (existing) {
    existing.title = title?.trim() || scraped.title;
    existing.content = scraped.content;
    existing.keywords = Array.isArray(keywords) ? keywords : existing.keywords;
    await user.save();
    return { knowledgeBase: serializeKnowledge(user.knowledgeBase), updated: true };
  }

  user.knowledgeBase.push({
    title: title?.trim() || scraped.title,
    content: scraped.content,
    sourceUrl: scraped.sourceUrl,
    sourceType: scraped.sourceType ?? "website",
    keywords: Array.isArray(keywords) ? keywords : [],
  });

  await user.save();
  return { knowledgeBase: serializeKnowledge(user.knowledgeBase), updated: false };
}

// ── SAVE EDITED PREVIEW (no re-scrape) ───────────────────────
export async function saveScrapedKnowledge(
  userId,
  { title, content, sourceUrl, sourceType, keywords } = {}
) {
  if (!title?.trim()) throw new AppError("Title is required", 400);
  if (!content?.trim()) throw new AppError("Content is required", 400);

  const user = await User.findById(userId);
  if (!user) throw new AppError("User not found", 404);
  if (user.knowledgeBase.length >= 200) {
    throw new AppError("Maximum 200 knowledge entries allowed", 400);
  }

  user.knowledgeBase.push({
    title: title.trim(),
    content: content.slice(0, 10000),
    sourceUrl: sourceUrl?.trim() ?? "",
    sourceType: sourceType ?? "website",
    keywords: Array.isArray(keywords) ? keywords : [],
  });

  await user.save();
  return { knowledgeBase: serializeKnowledge(user.knowledgeBase) };
}

// ── UPDATE EXISTING ENTRY ────────────────────────────────────
export async function updateKnowledgeEntry(
  userId,
  entryId,
  { title, content, sourceUrl, sourceType, keywords } = {}
) {
  const user = await User.findById(userId);
  if (!user) throw new AppError("User not found", 404);

  const entry = user.knowledgeBase.id(entryId);
  if (!entry) throw new AppError("Knowledge entry not found", 404);

  if (title !== undefined) entry.title = title.trim();
  if (content !== undefined) entry.content = content.slice(0, 10000);
  if (sourceUrl !== undefined) entry.sourceUrl = sourceUrl.trim();
  if (sourceType !== undefined) entry.sourceType = sourceType;
  if (keywords !== undefined && Array.isArray(keywords)) entry.keywords = keywords;

  await user.save();
  return { knowledgeBase: serializeKnowledge(user.knowledgeBase) };
}

// ── MANUAL SAVE ──────────────────────────────────────────────
export async function saveManualKnowledge(userId, { title, content, keywords } = {}) {
  if (!title?.trim()) throw new AppError("Title is required", 400);
  if (!content?.trim()) throw new AppError("Content is required", 400);

  const user = await User.findById(userId);
  if (!user) throw new AppError("User not found", 404);
  if (user.knowledgeBase.length >= 200) {
    throw new AppError("Maximum 200 knowledge entries allowed", 400);
  }

  user.knowledgeBase.push({
    title: title.trim(),
    content: content.trim(),
    sourceUrl: "",
    sourceType: "manual",
    keywords: Array.isArray(keywords) ? keywords : [],
  });

  await user.save();
  return { knowledgeBase: serializeKnowledge(user.knowledgeBase) };
}

// ── DELETE ───────────────────────────────────────────────────
export async function deleteKnowledge(userId, entryId) {
  const user = await User.findById(userId);
  if (!user) throw new AppError("User not found", 404);

  const entry = user.knowledgeBase.id(entryId);
  if (!entry) throw new AppError("Knowledge entry not found", 404);

  entry.deleteOne();
  await user.save();

  return { knowledgeBase: serializeKnowledge(user.knowledgeBase) };
}

// ── Serializer ───────────────────────────────────────────────
function serializeKnowledge(list) {
  return list.map((e) => ({
    _id: e._id,
    title: e.title,
    content: e.content,
    sourceUrl: e.sourceUrl ?? "",
    sourceType: e.sourceType ?? "manual",
    keywords: e.keywords ?? [],
    createdAt: e.createdAt,
    updatedAt: e.updatedAt,
  }));
}