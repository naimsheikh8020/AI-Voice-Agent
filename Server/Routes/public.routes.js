import express from "express";
import { asyncHandler } from "../utils/asyncHandler.util.js";
import {
  getPublicConfig,
  chatWithAssistant,
} from "../Controller/assistant/public.controller.js";

const router = express.Router();

router.get("/assistant/config", asyncHandler(getPublicConfig));
router.post("/assistant/chat", asyncHandler(chatWithAssistant));

export default router;