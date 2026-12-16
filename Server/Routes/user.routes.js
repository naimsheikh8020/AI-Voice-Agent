import express from "express";
import { requireAuth } from "../Middleware/requireAuth.js";
import { asyncHandler } from "../utils/asyncHandler.util.js";
import { saveAssistantController } from "../Controller/user/saveAssistant.controller.js";

const router = express.Router();

router.post("/save-assistant", requireAuth, asyncHandler(saveAssistantController));

export default router;