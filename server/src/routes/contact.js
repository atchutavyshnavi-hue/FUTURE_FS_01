import { Router } from "express";
import { createContactMessage } from "../controllers/contactController.js";
import { contactRateLimit } from "../middleware/rateLimit.js";

const router = Router();

// POST /api/contact
router.post("/", contactRateLimit, createContactMessage);

export default router;