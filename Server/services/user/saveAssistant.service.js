import User from "../../Models/user.model.js";
import { AppError } from "../../errors/AppError.js";
import { encrypt } from "../../utils/encrypt.util.js";
import { verifyGeminiKey } from "../../utils/gemini.util.js";
import {
  buildEmbedScript,
  buildEmbedScriptUrl,
} from "../../utils/embed.util.js";

const ALLOWED_TONES = ["friendly", "professional", "sales"];
const ALLOWED_THEMES = ["light", "dark", "glass", "neon"];
const HEX = /^#[0-9a-fA-F]{3,8}$/;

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
  if (assistantName !== undefined) user.assistantName = assistantName.trim();
  if (businessName !== undefined) user.businessName = businessName.trim();
  if (businessType !== undefined) user.businessType = businessType.trim();
  if (businessDescription !== undefined)
    user.businessDescription = businessDescription;
  if (tone !== undefined) user.tone = tone;
  if (theme !== undefined) user.theme = theme;
  if (enableVoice !== undefined) user.enableVoice = enableVoice;
  if (enableNavigation !== undefined) user.enableNavigation = enableNavigation;
  if (pages !== undefined) user.pages = normalizePages(pages);

  // ── Gemini API key (verify + encrypt) ──────────────────────
  if (geminiApiKey !== undefined) {
    if (geminiApiKey === "") {
      user.geminiApiKeyEncrypted = null;
      user.geminiStatus = "not_configured";
    } else {
      const check = await verifyGeminiKey(geminiApiKey);
      if (!check.valid) {
        throw new AppError(
          "Invalid Gemini API key. Please check and try again.",
          400
        );
      }
      user.geminiApiKeyEncrypted = encrypt(geminiApiKey);
      user.geminiStatus = "active";
    }
  }

  user.isSetUpComplete = Boolean(user.geminiApiKeyEncrypted);

  await user.save();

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
    knowledgeBase: user.knowledgeBase,
    popupDesign: user.popupDesign,
    geminiStatus: user.geminiStatus,
    isSetUpComplete: user.isSetUpComplete,
    totalMessages: user.totalMessages,
    requestLimit: user.requestLimit,
    plan: user.plan,

    embedScriptUrl: buildEmbedScriptUrl(),
    embedScript: buildEmbedScript(user),
  };
}

// ── POPUP DESIGN ─────────────────────────────────────────────
export async function savePopupDesign(userId, input = {}) {
  const { background, text, border, accent, radius, greeting } = input;

  if (background !== undefined && !HEX.test(background))
    throw new AppError("Invalid background color", 400);
  if (text !== undefined && !HEX.test(text))
    throw new AppError("Invalid text color", 400);
  if (border !== undefined && !HEX.test(border))
    throw new AppError("Invalid border color", 400);
  if (accent !== undefined && !HEX.test(accent))
    throw new AppError("Invalid accent color", 400);
  if (
    radius !== undefined &&
    (typeof radius !== "number" || radius < 0 || radius > 48)
  )
    throw new AppError("Radius must be between 0 and 48", 400);
  if (greeting !== undefined && greeting.length > 500)
    throw new AppError("Greeting too long", 400);

  const user = await User.findById(userId);
  if (!user) throw new AppError("User not found", 404);

  const existing = user.popupDesign?.toObject?.() ?? user.popupDesign ?? {};

  user.popupDesign = {
    ...existing,
    ...(background !== undefined && { background }),
    ...(text !== undefined && { text }),
    ...(border !== undefined && { border }),
    ...(accent !== undefined && { accent }),
    ...(radius !== undefined && { radius }),
    ...(greeting !== undefined && { greeting }),
  };

  await user.save();

  return {
    popupDesign: {
      background: user.popupDesign.background,
      text: user.popupDesign.text,
      border: user.popupDesign.border,
      accent: user.popupDesign.accent,
      radius: user.popupDesign.radius,
      greeting: user.popupDesign.greeting,
    },
  };
}