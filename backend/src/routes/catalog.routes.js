import { Router } from "express";
import { listPublicTemplates, getPublicTemplate } from "../controllers/templateController.js";
import { listPlans, getMySubscription } from "../controllers/subscriptionController.js";
import { verifyToken } from "../middleware/auth.middleware.js";

const router = Router();
router.get("/templates", listPublicTemplates);
router.get("/templates/:slug", getPublicTemplate);
router.get("/plans", listPlans);
router.get("/subscriptions/me", verifyToken, getMySubscription);
export default router;
