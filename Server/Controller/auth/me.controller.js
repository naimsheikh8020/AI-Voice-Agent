import { getCurrentUser } from "../../services/auth/me.service.js";
import { AppError } from "../../errors/AppError.js";
import { buildEmbedScript, buildEmbedScriptUrl } from "../../utils/embed.util.js";

export async function me(req, res) {
  const user = await getCurrentUser(req.user._id);
  if (!user) throw new AppError("User not found", 404);

  const sanitized = {
    ...user,
    pages: user.pages ?? [],
    knowledgeBase: user.knowledgeBase ?? [],
    popupDesign: user.popupDesign ?? {
      background: "#18181c",
      text: "#f4f4f5",
      border: "#2a2a31",
      accent: "#ec4899",
      radius: 18,
      greeting: "",
    },
    embedScriptUrl: buildEmbedScriptUrl(),
    embedScript: buildEmbedScript(user),
  };

  return res.status(200).json({ success: true, user: sanitized });
}