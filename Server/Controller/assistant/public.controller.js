import User from "../../Models/user.model.js";
import { AppError } from "../../errors/AppError.js";
import { decrypt } from "../../utils/encrypt.util.js";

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

export async function chatWithAssistant(req, res) {
  const { userId, message } = req.body ?? {};
  if (!userId) throw new AppError("userId is required", 400);
  if (!message || typeof message !== "string") {
    throw new AppError("message is required", 400);
  }

  const user = await User.findById(userId).select(
    "+geminiApiKeyEncrypted assistantName businessName businessDescription tone knowledgeBase pages"
  );
  if (!user) throw new AppError("Assistant not found", 404);
  if (!user.geminiApiKeyEncrypted) {
    throw new AppError("Assistant is not configured", 400);
  }

  const apiKey = decrypt(user.geminiApiKeyEncrypted);

  // Build a system prompt using user's business context + knowledge
  const knowledge = (user.knowledgeBase ?? [])
    .slice(0, 5)
    .map((k) => `### ${k.title}\n${(k.content || "").slice(0, 1500)}`)
    .join("\n\n");

  const systemPrompt = `You are ${user.assistantName || "an AI assistant"} for ${user.businessName || "a business"}.
Tone: ${user.tone || "friendly"}.
Business description: ${user.businessDescription || ""}
Use the following knowledge to answer:\n${knowledge}
Be concise and helpful.`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`;

  const geminiRes = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [{ text: `${systemPrompt}\n\nUser: ${message}` }],
        },
      ],
    }),
  });

  if (!geminiRes.ok) {
    const errText = await geminiRes.text();
    console.error("Gemini error:", geminiRes.status, errText);
    throw new AppError("AI service failed", 502);
  }

  const data = await geminiRes.json();
  const reply =
    data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
    "Sorry, I couldn't generate a response.";

  return res.status(200).json({ success: true, reply });
}