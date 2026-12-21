import express from "express";
import { asyncHandler } from "../utils/asyncHandler.util.js";
import { getPublicConfig } from "../Controller/assistant/public.controller.js";

const router = express.Router();

router.get("/assistant/config", asyncHandler(getPublicConfig));

export default router;