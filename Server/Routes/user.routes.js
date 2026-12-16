import express from "express";
import { requireAuth } from "../Middleware/requireAuth.js";
import { asyncHandler } from "../utils/asyncHandler.util.js";
import { saveAssistantController } from "../Controller/user/saveAssistant.controller.js";
import { addKnowledgeController, deleteKnowledgeController, listKnowledgeController } from "../Controller/user/knowledge.controller.js";

const router = express.Router();

router.post("/save-assistant", requireAuth, asyncHandler(saveAssistantController));

// Knowledge base
router.get   ("/knowledge",         requireAuth, asyncHandler(listKnowledgeController));
router.post  ("/knowledge",         requireAuth, asyncHandler(addKnowledgeController));
router.delete("/knowledge/:entryId", requireAuth, asyncHandler(deleteKnowledgeController));

export default router;