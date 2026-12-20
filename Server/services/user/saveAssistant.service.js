import User from "../../Models/user.model.js";
import { AppError } from "../../errors/AppError.js";
import { encrypt } from "../../utils/encrypt.util.js";

const ALLOWED_TONES = ["friendly", "professional", "sales"];
const ALLOWED_THEMES = ["light", "dark", "glass", "neon"];

function normalizePages(pages) {
  if (!Array.isArray(pages)) return pages;
  return pages
    .map((p) => ({
      name: typeof p?.name === "string" ? p.name.trim() : "",
      path: typeof p?.path === "string" ? p.path.trim() : "",
      keywords: Array.isArray(p?.keywords)
        ? p.keywords.map((k) => String(k).trim()).filter(Boolean)
        : [],
    }))
    .filter((p) => p.name && p.path);
}

export async function saveAssistant(userId, input = {}) {
  const {
    assistantName,
    businessName,
    businessType,
    businessDescription,
    tone,
    theme,
    enableVoice,
    enableNavigation,
    geminiApiKey,
    pages,
  } = input;

  // ── Validation ─────────────────────────────────────────────
  if (tone !== undefined && !ALLOWED_TONES.includes(tone)) {
    throw new AppError("Invalid tone", 400);
  }
  if (theme !== undefined && !ALLOWED_THEMES.includes(theme)) {
    throw new AppError("Invalid theme", 400);
  }
  if (pages !== undefined) {
    if (!Array.isArray(pages)) throw new AppError("pages must be an array", 400);
    if (pages.length > 100) throw new AppError("Maximum 100 pages allowed", 400);
  }
  if (enableVoice !== undefined && typeof enableVoice !== "boolean") {
    throw new AppError("enableVoice must be a boolean", 400);
  }
  if (enableNavigation !== undefined && typeof enableNavigation !== "boolean") {
    throw new AppError("enableNavigation must be a boolean", 400);
  }

  // ⚠️ geminiApiKeyEncrypted has select:false — must opt in explicitly
  const user = await User.findById(userId).select("+geminiApiKeyEncrypted");
  if (!user) throw new AppError("User not found", 404);

  // ── Update fields (only when sent) ─────────────────────────
  if (assistantName !== undefined)
    user.assistantName = assistantName.trim();
  if (businessName !== undefined)
    user.businessName = businessName.trim();
  if (businessType !== undefined)
    user.businessType = businessType.trim();
  if (businessDescription !== undefined)
    user.businessDescription = businessDescription;
  if (tone !== undefined) user.tone = tone;
  if (theme !== undefined) user.theme = theme;
  if (enableVoice !== undefined) user.enableVoice = enableVoice;
  if (enableNavigation !== undefined) user.enableNavigation = enableNavigation;
  if (pages !== undefined) user.pages = normalizePages(pages);

  // ── Gemini API key (encrypted) ─────────────────────────────
  if (geminiApiKey !== undefined) {
    if (geminiApiKey === "") {
      user.geminiApiKeyEncrypted = null;
      user.geminiStatus = "not_configured";
    } else {
      user.geminiApiKeyEncrypted = encrypt(geminiApiKey);
      user.geminiStatus = "active";
    }
  }

  // ── Setup is complete only when a Gemini key is stored ─────
  user.isSetUpComplete = Boolean(user.geminiApiKeyEncrypted);

  await user.save();

  // ── Return sanitized user (never the encrypted key) ────────
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    assistantName: user.assistantName,
    businessName: user.businessName,
    businessType: user.businessType,
    businessDescription: user.businessDescription,
    tone: user.tone,
    theme: user.theme,
    enableVoice: user.enableVoice,
    enableNavigation: user.enableNavigation,
    pages: user.pages,
    geminiStatus: user.geminiStatus,
    isSetUpComplete: user.isSetUpComplete,
  };
}