import express from "express";
import { requireAuth } from "../Middleware/requireAuth.js";
import { asyncHandler } from "../utils/asyncHandler.util.js";
import { saveAssistantController } from "../Controller/user/saveAssistant.controller.js";
import { savePopupDesignController } from "../Controller/user/savePopupDesign.controller.js";   // 👈 ADD

import {
  scrapeKnowledge,
  previewScrape,
  saveScrapedKnowledgeController,
  createManualKnowledge,
  updateKnowledge,
  removeKnowledge,
} from "../Controller/knowledge/knowledge.controller.js";

const router = express.Router();

router.post("/save-assistant", requireAuth, asyncHandler(saveAssistantController));

router.post("/knowledge/scrape", requireAuth, asyncHandler(scrapeKnowledge));
router.post("/knowledge/preview", requireAuth, asyncHandler(previewScrape));
router.post("/knowledge/save", requireAuth, asyncHandler(saveScrapedKnowledgeController));
router.post("/knowledge/manual", requireAuth, asyncHandler(createManualKnowledge));
router.patch("/knowledge/:id", requireAuth, asyncHandler(updateKnowledge));
router.delete("/knowledge/:id", requireAuth, asyncHandler(removeKnowledge));

router.put("/popup-design", requireAuth, asyncHandler(savePopupDesignController));   // 👈 now defined

export default router;