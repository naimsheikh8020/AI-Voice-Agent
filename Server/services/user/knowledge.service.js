import { AppError } from "../../errors/AppError.js";
import userModel from "../../Models/user.model.js";

const MAX_ENTRIES = 200;
const MAX_CONTENT_LENGTH = 10000;
const MAX_TITLE_LENGTH = 200;

/**
 * GET /api/user/knowledge
 * Returns the user's knowledge base entries.
 */
export async function listKnowledge(userId) {
  const user = await userModel.findById(userId).select("knowledgeBase").lean();
  if (!user) throw new AppError("User not found", 404);
  return user.knowledgeBase ?? [];
}

/**
 * POST /api/user/knowledge
 * Adds one entry. Returns the updated knowledge base.
 */
export async function addKnowledge(userId, { title = "", content }) {
  if (typeof content !== "string" || content.trim().length === 0) {
    throw new AppError("Content is required", 400);
  }
  if (content.length > MAX_CONTENT_LENGTH) {
    throw new AppError(`Content must be under ${MAX_CONTENT_LENGTH} characters`, 400);
  }
  if (typeof title !== "string") {
    throw new AppError("Title must be a string", 400);
  }
  if (title.length > MAX_TITLE_LENGTH) {
    throw new AppError(`Title must be under ${MAX_TITLE_LENGTH} characters`, 400);
  }

  const user = await userModel.findById(userId);
  if (!user) throw new AppError("User not found", 404);

  if (user.knowledgeBase.length >= MAX_ENTRIES) {
    throw new AppError(`Maximum ${MAX_ENTRIES} knowledge entries allowed`, 400);
  }

  user.knowledgeBase.push({
    title: title.trim(),
    content: content.trim(),
  });
  await user.save();

  return user.knowledgeBase;
}

/**
 * DELETE /api/user/knowledge/:entryId
 * Removes one entry by its _id. Returns the updated knowledge base.
 */
export async function deleteKnowledge(userId, entryId) {
  const user = await userModel.findById(userId);
  if (!user) throw new AppError("User not found", 404);

  const entry = user.knowledgeBase.id(entryId);
  if (!entry) throw new AppError("Knowledge entry not found", 404);

  entry.deleteOne();
  await user.save();

  return user.knowledgeBase;
}