import User from "../../Models/user.model.js";
import { AppError } from "../../errors/AppError.js";
import { decrypt } from "../../utils/encrypt.util.js";
import { retrieveRelevantKnowledge } from "../../utils/rag.util.js";
import { detectNavigation } from "../../utils/navigation.util.js";

// Flash-Lite first (most available on free tier), flagship as fallback
const GEMINI_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-3.8-flash",
];

const REQUEST_TIMEOUT = 5000;     // 5s per attempt
const FALLBACK_REPLY =
  "I'm having trouble reaching the AI service right now. Please try again in a moment.";

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function callGeminiOnce(apiKey, model, body) {
  const url =
    `https://generativelanguage.googleapis.com/v1beta/models/` +
    `${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    return res;
  } finally {
    clearTimeout(timer);
  }
}

async function attemptModel(apiKey, model, body) {
  try {
    const res = await callGeminiOnce(apiKey, model, body);
    const text = await res.text();

    if (res.ok) {
      let data = null;
      try {
        data = JSON.parse(text);
      } catch (e) {
        console.warn("[chat] JSON parse error:", e);
      }
      return { ok: true, status: res.status, text, data, model };
    }

    return { ok: false, status: res.status, text, model };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      text: err && err.message ? err.message : String(err),
      model,
    };
  }
}

async function callGeminiWithFallback(apiKey, body) {
  let lastStatus = 0;
  let lastText = "";

  for (let i = 0; i < GEMINI_MODELS.length; i++) {
    const model = GEMINI_MODELS[i];
    const result = await attemptModel(apiKey, model, body);

    if (result.ok) return result;

    lastStatus = result.status;
    lastText = result.text;

    if (result.status === 400 || result.status === 403) {
      return { ok: false, status: result.status, text: result.text, permanent: true };
    }

    // Tiny delay before next model
    if (i < GEMINI_MODELS.length - 1) {
      await sleep(100 + Math.random() * 150);
    }
  }

  return { ok: false, allFailed: true, lastStatus, lastText };
}

// ── GET /api/public/assistant/config ─────────────────────────
export async function getPublicConfig(req, res) {
  const userId = req.query.userId;
  if (!userId) throw new AppError("userId is required", 400);

  const user = await User.findById(userId).select(
    "assistantName popupDesign enableVoice enableNavigation"
  );
  if (!user) throw new AppError("Assistant not found", 404);

  return res.status(200).json({
    success: true,
    config: {
      userId: user._id,
      assistantName: user.assistantName || "AI Assistant",
      popupDesign: user.popupDesign ?? {
        background: "#18181c",
        text: "#f4f4f5",
        border: "#2a2a31",
        accent: "#ec4899",
        radius: 18,
        greeting: "",
      },
      enableVoice: user.enableVoice,
      enableNavigation: user.enableNavigation,
    },
  });
}

// ── POST /api/public/assistant/chat ──────────────────────────
export async function chatWithAssistant(req, res) {
  const { userId, message, language } = req.body ?? {};
  if (!userId) throw new AppError("userId is required", 400);
  if (!message || typeof message !== "string" || !message.trim()) {
    throw new AppError("message is required", 400);
  }

  const user = await User.findById(userId).select(
    "+geminiApiKeyEncrypted assistantName businessName businessType " +
    "businessDescription tone enableNavigation pages knowledgeBase " +
    "geminiStatus totalMessages requestLimit plan"
  );
  if (!user) throw new AppError("Assistant not found", 404);
  if (!user.geminiApiKeyEncrypted) {
    throw new AppError("Assistant is not configured", 400);
  }

  if (user.totalMessages >= user.requestLimit) {
    throw new AppError("Monthly message limit reached", 429);
  }

  const apiKey = decrypt(user.geminiApiKeyEncrypted);

  // Navigation intent
  let navigation = null;
  if (user.enableNavigation) {
    navigation = detectNavigation(message, user.pages || []);
  }

  // RAG — top 3 relevant entries, 1500 chars each (was 2500)
  const relevant = retrieveRelevantKnowledge(
    message,
    user.knowledgeBase || [],
    3
  );

  const knowledgeBlock = relevant
    .map(
      (k, i) =>
        `### Source ${i + 1}: ${k.title || "Knowledge"}\n${(k.content || "").slice(0, 1500)}`
    )
    .join("\n\n");

  // System prompt
  const toneInstructions = {
    friendly: "Warm, casual, approachable. Use simple words.",
    professional: "Polite, formal, concise. Avoid slang.",
    sales: "Persuasive, benefit-focused, encourage action.",
  };

  const languageHint =
    language === "bn-BD" ? "Reply in Bangla (বাংলা)." :
    language === "hi-IN" ? "Reply in Hindi (हिन्दी)." :
    language === "de-DE" ? "Reply in German (Deutsch)." :
    "Reply in English.";

  const systemPrompt = [
    `You are ${user.assistantName || "an AI assistant"} representing ${user.businessName || "the business"}.`,
    user.businessType ? `Business type: ${user.businessType}.` : "",
    user.businessDescription ? `About the business: ${user.businessDescription}` : "",
    `Tone: ${toneInstructions[user.tone] || toneInstructions.friendly}`,
    `VOICE REPLIES: SHORT (1-2 sentences). No markdown, no bullets, no lists.`,
    languageHint,
    navigation
      ? `User wants to navigate to "${navigation.name}" at "${navigation.path}". Mention this naturally.`
      : "",
    knowledgeBlock
      ? `Answer ONLY from this knowledge (say you don't know otherwise):\n\n${knowledgeBlock}`
      : "Answer from the business context above.",
  ]
    .filter(Boolean)
    .join("\n\n");

  const body = {
    contents: [{ role: "user", parts: [{ text: `${systemPrompt}\n\nUser: ${message}` }] }],
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 100,   // was 300 → shorter output = faster
    },
  };

  const result = await callGeminiWithFallback(apiKey, body);

  if (!result.ok) {
    if (result.permanent) {
      user.geminiStatus = "invalid";
      await user.save();
      throw new AppError("Gemini API key is invalid.", 400);
    }

    console.error(
      "[chat] All Gemini models failed. lastStatus:",
      result.lastStatus,
      "text:",
      (result.lastText || "").slice(0, 300)
    );

    user.geminiStatus = result.lastStatus === 429 ? "quota_exceeded" : "active";
    await user.save();

    return res.status(200).json({
      success: true,
      reply: FALLBACK_REPLY,
      navigation: null,
      sources: [],
      remaining: Math.max(user.requestLimit - user.totalMessages, 0),
      degraded: true,
    });
  }

  const parts = result.data?.candidates?.[0]?.content?.parts ?? [];
  const reply = parts.map((p) => p.text).join("").trim() || FALLBACK_REPLY;

  user.totalMessages = (user.totalMessages || 0) + 1;
  if (user.geminiStatus !== "active") user.geminiStatus = "active";
  await user.save();

  return res.status(200).json({
    success: true,
    reply,
    navigation: navigation
      ? { name: navigation.name, path: navigation.path }
      : null,
    sources: relevant.map((k) => k.title).filter(Boolean),
    remaining: Math.max(user.requestLimit - user.totalMessages, 0),
    model: result.model,
  });
}