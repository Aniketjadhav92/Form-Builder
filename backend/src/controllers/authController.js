import {
  registerUser,
  loginUser,
  loginWithGoogle,
  publicUser,
  verifyLoginOtp,
  resendOtp as resendOtpService,
} from "../services/auth.service.js";
import { validateRegisterInput, validateLoginInput } from "../validations/auth.validation.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ok, fail } from "../utils/apiResponse.js";
import User from "../models/User.js";

export const register = asyncHandler(async (req, res) => {
  const body = { ...req.body, name: req.body.name || req.body.email?.split("@")[0] };
  const validationError = validateRegisterInput(body);
  if (validationError) return fail(res, validationError, 400);
  ok(res, await registerUser(body), 201);
});

export const login = asyncHandler(async (req, res) => {
  const validationError = validateLoginInput(req.body);
  if (validationError) return fail(res, validationError, 400);
  ok(res, await loginUser(req.body));
});

export const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  if (!user) return fail(res, "User not found.", 404);
  ok(res, { user: publicUser(user) });
});

export async function googleLogin(req, res, next) {
  try {
    const session = await loginWithGoogle(req.body || {});
    return res.json({ success: true, ...session });
  } catch (error) {
    return next(error);
  }
}

export const verifyOtp = asyncHandler(async (req, res) => {
  const { email, code } = req.body;
  if (!email || !code) return fail(res, "Email and 6-digit code are required.", 400);
  ok(res, await verifyLoginOtp({ email, code }));
});

export const resendOtp = asyncHandler(async (req, res) => {
  const { email } = req.body;
  if (!email) return fail(res, "Email is required.", 400);
  ok(res, await resendOtpService({ email }));
});