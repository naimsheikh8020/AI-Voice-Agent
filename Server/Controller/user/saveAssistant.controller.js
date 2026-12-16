import { saveAssistant } from "../../services/user/saveAssistant.service.js";

export async function saveAssistantController(req, res) {
  const user = await saveAssistant(req.user._id, req.body);
  return res.status(200).json({
    success: true,
    message: "Assistant settings saved successfully",
    user,
  });
}