import { Router } from "express";
import { register, login, getMe, googleLogin, verifyOtp, resendOtp } from "../controllers/authController.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/auth/google", googleLogin);
router.post("/verify-otp", verifyOtp);
router.post("/resend-otp", resendOtp);

export default router;