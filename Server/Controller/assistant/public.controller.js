import User from "../../Models/user.model.js";
import { AppError } from "../../errors/AppError.js";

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