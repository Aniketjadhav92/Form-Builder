import { Router } from "express";
import authRoutes from "./auth.routes.js";
import formRoutes from "./form.routes.js";
import submissionRoutes from "./submission.routes.js";
import adminRoutes from "./admin.routes.js";
import catalogRoutes from "./catalog.routes.js";

const router = Router();
router.use("/api", authRoutes);
router.use("/api", formRoutes);
router.use("/api", submissionRoutes);
router.use("/api", catalogRoutes);
router.use("/api/admin", adminRoutes);
export default router;
