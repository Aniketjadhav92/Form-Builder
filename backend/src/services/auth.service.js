import crypto from "crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { OAuth2Client } from "google-auth-library";
import User from "../models/User.js";

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

function createAppError(message, statusCode = 400) {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
}

function resolveExpiresIn(value, fallback = "7d") {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  const cleaned = String(value ?? "")
    .trim()
    .replace(/^["']|["']$/g, "")
    .trim();
  if (!cleaned) return fallback;
  if (/^\d+$/.test(cleaned)) return Number(cleaned);
  return cleaned;
}

function signToken(user) {
  const secret = String(process.env.JWT_SECRET || "").trim();
  if (!secret) {
    throw createAppError("JWT_SECRET is not configured on the server.", 500);
  }
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role || "user" },
    secret,
    { expiresIn: resolveExpiresIn(process.env.JWT_EXPIRES_IN, "7d") }
  );
}

function generateSixDigitOtp() {
  return String(crypto.randomInt(100000, 999999));
}

export function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role || "user",
    avatar: user.avatar || "",
    isVerified: Boolean(user.isVerified),
  };
}

export async function registerUser({ name, email, password }) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  const existing = await User.findOne({ email: normalizedEmail });

  if (existing && existing.isVerified) {
    throw createAppError("An account with this email already exists.", 409);
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const otpCode = generateSixDigitOtp();
  const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);

  let user;
  if (existing) {
    existing.name = name || existing.name;
    existing.password = hashedPassword;
    existing.otpCode = otpCode;
    existing.otpExpiresAt = otpExpiresAt;
    user = await existing.save();
  } else {
    user = await User.create({
      name: name || normalizedEmail.split("@")[0],
      email: normalizedEmail,
      password: hashedPassword,
      isVerified: false,
      otpCode,
      otpExpiresAt,
    });
  }

  return {
    message: "Verification code sent to your email.",
    email: user.email,
  };
}

export async function verifyLoginOtp({ email, code }) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  const user = await User.findOne({ email: normalizedEmail });

  if (!user || !user.otpCode || user.otpCode !== String(code).trim()) {
    throw createAppError("Invalid verification code.", 400);
  }

  if (user.otpExpiresAt && new Date(user.otpExpiresAt) < new Date()) {
    throw createAppError("Verification code has expired. Please request a new one.", 400);
  }

  user.isVerified = true;
  user.otpCode = undefined;
  user.otpExpiresAt = undefined;
  await user.save();

  return {
    token: signToken(user),
    user: publicUser(user),
  };
}

export async function resendOtp({ email }) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  const user = await User.findOne({ email: normalizedEmail });

  if (!user) {
    throw createAppError("No account found with this email.", 404);
  }

  user.otpCode = generateSixDigitOtp();
  user.otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
  await user.save();

  return {
    message: "A new verification code has been sent.",
    email: user.email,
  };
}

export async function loginUser({ email, password }) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  const user = await User.findOne({ email: normalizedEmail });

  if (!user || !user.password) {
    throw createAppError("Invalid email or password.", 401);
  }

  if (user.isVerified === false) {
    throw createAppError("Please verify your email address before signing in.", 403);
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw createAppError("Invalid email or password.", 401);
  }

  return {
    token: signToken(user),
    user: publicUser(user),
  };
}

export async function loginWithGoogle(payload = {}) {
  let email;
  let name;
  let googleId;
  let avatar;

  const accessToken = payload.access_token || payload.accessToken;
  const idToken = payload.idToken || payload.credential || payload.token;

  if (accessToken) {
    const googleRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (!googleRes.ok) {
      throw createAppError("Invalid Google access token.", 401);
    }

    const profile = await googleRes.json();
    email = profile.email;
    name = profile.name;
    googleId = profile.sub;
    avatar = profile.picture;
  } else if (idToken) {
    const ticket = await googleClient.verifyIdToken({
      idToken,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const data = ticket.getPayload();
    email = data?.email;
    name = data?.name;
    googleId = data?.sub;
    avatar = data?.picture;
  } else {
    throw createAppError("Google credential is required.", 400);
  }

  if (!email) {
    throw createAppError("Google account email not available.", 400);
  }

  const normalizedEmail = email.trim().toLowerCase();
  let user = await User.findOne({ email: normalizedEmail });

  if (!user) {
    user = await User.create({
      name: name || normalizedEmail.split("@")[0],
      email: normalizedEmail,
      googleId,
      avatar,
      isVerified: true,
    });
  } else {
    let changed = false;
    if (googleId && !user.googleId) {
      user.googleId = googleId;
      changed = true;
    }
    if (!user.isVerified) {
      user.isVerified = true;
      changed = true;
    }
    if (avatar && !user.avatar) {
      user.avatar = avatar;
      changed = true;
    }
    if (changed) {
      await user.save();
    }
  }

  return {
    token: signToken(user),
    user: publicUser(user),
  };
}