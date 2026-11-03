import { Router } from "express";
import { verifyToken } from "../middleware/auth.middleware.js";
import { createDraft, getForm, updateFormById, publishForm } from "../controllers/formController.js";

const router = Router();
router.post("/forms/create", verifyToken, createDraft);
router.get("/forms/:id", getForm);
router.put("/forms/:id", verifyToken, updateFormById);
router.post("/publish", verifyToken, publishForm);
export default router;
