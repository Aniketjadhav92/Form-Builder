import { Router } from "express";
import { submitForm } from "../controllers/submissionController.js";

const router = Router();

router.post("/submit", submitForm);

export default router;
