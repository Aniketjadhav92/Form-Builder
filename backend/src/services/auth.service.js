import { OAuth2Client } from "google-auth-library";
import User from "../models/User.js";
import { hashPassword, comparePassword } from "../lib/password.js";
import { signToken } from "../lib/jwt.js";
import nodemailer from "nodemailer";

/* ------------------------------------------------------------------ */
/*  Dynamic Email Transporter                                         */
/* ------------------------------------------------------------------ */

function getTransporter() {
  const user = String(process.env.EMAIL_USER || "").trim();
  // Strip any accidental spaces from Google's 16-letter code (e.g. "abcd efgh ijkl mnop" -> "abcdefghijklmnop")
  const pass = String(process.env.EMAIL_PASS || "").replace(/\s+/g, "").trim();

  if (!user || !pass) {
    console.log(`\n⚠️ [EMAIL CONFIG MISSING]`);
    console.log(`EMAIL_USER: ${user ? `Loaded (\${user})` : "❌ MISSING"}`);
    console.log(`EMAIL_PASS: ${pass ? `Loaded (\${pass.length} chars)` : "❌ MISSING"}`);
    console.log(`Make sure EMAIL_USER and EMAIL_PASS are in backend/.env and restart nodemon.\n`);
    return null;
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass }
  });
}

async function sendOtpEmail(toEmail, otpCode, userName = "there") {
  const transporter = getTransporter();

  // If no email configured, fall back to terminal so you're not stuck
  if (!transporter) {
    console.log(`\n========================================`);
    console.log(`📬 [DEV TERMINAL OTP FALLBACK]`);
    console.log(`To: ${toEmail}`);
    console.log(`OTP Code: 👉 ${otpCode} 👈`);
    console.log(`========================================\n`);
    return true;
  }

  const mailOptions = {
    from: `"LoyaNox" <${process.env.EMAIL_USER}>`,
    to: toEmail,
    subject: `${otpCode} is your LoyaNox verification code`,
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 460px; margin: 0 auto; padding: 32px 24px; background: #ffffff; border-radius: 16px; border: 1px solid #f1f5f9;">
        <h2 style="color: #ea580c; margin: 0; font-size: 22px; font-weight: 800;">LoyaNox</h2>
        <p style="color: #64748b; font-size: 13px; margin-top: 4px;">Verification Code</p>
        <p style="font-size: 14px; color: #334155; line-height: 22px; margin-top: 20px;">Hi ${userName},</p>
        <p style="font-size: 14px; color: #334155; line-height: 22px;">Please enter this 6-digit verification code to proceed. This code expires in <strong>10 minutes</strong>:</p>
        
        <div style="background: #fff7ed; border: 1px solid #ffedd5; border-radius: 12px; padding: 18px; text-align: center; margin: 24px 0;">
          <span style="font-family: monospace; font-size: 32px; font-weight: 800; letter-spacing: 8px; color: #ea580c;">${otpCode}</span>
        </div>

        <p style="font-size: 12px; color: #94a3b8; line-height: 18px; margin-top: 24px;">If you did not request this, please ignore this email.</p>
      </div>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`\n🎉 ✅ REAL EMAIL SENT to: ${toEmail}\n`);
    return true;
  } catch (err) {
    console.error(`\n❌ Failed to deliver email to ${toEmail}:`, err.message);
    console.log(`👉 Terminal OTP Fallback: ${otpCode}\n`);
    return false;
  }
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                           */
/* ------------------------------------------------------------------ */

function adminEmails() {
  return String(process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    plan: user.plan
  };
}

function createSession(user) {
  return {
    token: signToken({ id: String(user._id), role: user.role }),
    user: publicUser(user)
  };
}

/* ------------------------------------------------------------------ */
/*  Auth Operations                                                   */
/* ------------------------------------------------------------------ */

export async function registerUser({ name, email, password }) {
  const normalizedEmail = email.trim().toLowerCase();
  let user = await User.findOne({ email: normalizedEmail });

  if (user && user.isEmailVerified) {
    const err = new Error("Email already registered. Please sign in.");
    err.status = 409;
    throw err;
  }

  const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
  const otpHash = await hashPassword(otpCode);
  const otpExpires = new Date(Date.now() + 10 * 60 * 1000);
  const role = adminEmails().includes(normalizedEmail) ? "admin" : "user";
  const encryptedPassword = await hashPassword(password);

  if (!user) {
    user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: encryptedPassword,
      role,
      isEmailVerified: false,
      otpHash,
      otpExpires
    });
  } else {
    user.name = name.trim();
    user.password = encryptedPassword;
    user.otpHash = otpHash;
    user.otpExpires = otpExpires;
    if (adminEmails().includes(normalizedEmail)) {
      user.role = "admin";
    }
    await user.save();
  }

  // Non-blocking background email dispatch
  sendOtpEmail(normalizedEmail, otpCode, user.name).catch((err) => {
    console.error("Background email delivery failed:", err.message);
  });

  return { message: "Verification code sent to your email.", email: normalizedEmail };
}

export async function verifyLoginOtp({ email, code }) {
  const normalizedEmail = email.trim().toLowerCase();
  const user = await User.findOne({ email: normalizedEmail }).select("+otpHash +otpExpires");

  if (!user || !user.otpHash || !user.otpExpires) {
    const err = new Error("No active code found. Please request a new one.");
    err.status = 400;
    throw err;
  }

  if (new Date() > user.otpExpires) {
    const err = new Error("Verification code has expired. Please request a new one.");
    err.status = 400;
    throw err;
  }

  const isMatch = await comparePassword(String(code).trim(), user.otpHash);
  if (!isMatch) {
    const err = new Error("Invalid verification code. Please check and try again.");
    err.status = 400;
    throw err;
  }

  user.isEmailVerified = true;
  user.otpHash = undefined;
  user.otpExpires = undefined;
  if (adminEmails().includes(normalizedEmail) && user.role !== "admin") {
    user.role = "admin";
  }
  await user.save();

  return createSession(user);
}

export async function loginUser({ email, password }) {
  const normalizedEmail = email.trim().toLowerCase();
  const user = await User.findOne({ email: normalizedEmail }).select("+password");

  if (!user || !user.password || !(await comparePassword(password, user.password))) {
    const err = new Error("Invalid email or password.");
    err.status = 401;
    throw err;
  }

  // Optional check: ensure they verified their email during registration
  if (user.isEmailVerified === false) {
    const err = new Error("Please verify your email address before signing in.");
    err.status = 403;
    throw err;
  }

  // ✅ Directly create and return the session (token + user data) without generating or sending an OTP
  return createSession(user);
}

export async function resendOtp({ email }) {
  const normalizedEmail = email.trim().toLowerCase();
  const user = await User.findOne({ email: normalizedEmail });

  if (!user) {
    const err = new Error("User not found.");
    err.status = 404;
    throw err;
  }

  const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
  user.otpHash = await hashPassword(otpCode);
  user.otpExpires = new Date(Date.now() + 10 * 60 * 1000);
  await user.save();

  // Non-blocking background email dispatch
  sendOtpEmail(normalizedEmail, otpCode, user.name).catch((err) => {
    console.error("Background email delivery failed:", err.message);
  });

  return { message: "A new verification code has been sent." };
}

export async function loginWithGoogle(body) {
  const clientId = String(process.env.GOOGLE_CLIENT_ID || "").replace(/^["']|["']\$/g, "").trim();
  if (!clientId) {
    const err = new Error("Google sign-in is not configured on the server.");
    err.status = 503;
    throw err;
  }

  let token = body;
  if (typeof token === "object" && token !== null) {
    token = token.credential || token.idToken || token.token || token;
  }
  if (typeof token === "object" && token !== null) {
    token = token.credential || token.idToken || token.token;
  }

  const googleClient = new OAuth2Client(clientId);
  let ticket;

  try {
    ticket = await googleClient.verifyIdToken({ idToken: token, audience: clientId });
  } catch (verifyError) {
    const err = new Error("Invalid Google credential: " + verifyError.message);
    err.status = 401;
    throw err;
  }

  const payload = ticket.getPayload();
  if (!payload?.sub || !payload.email || payload.email_verified !== true) {
    const err = new Error("Google account email could not be verified.");
    err.status = 401;
    throw err;
  }

  const normalizedEmail = payload.email.trim().toLowerCase();
  let user = await User.findOne({ $or: [{ googleId: payload.sub }, { email: normalizedEmail }] });
  const role = adminEmails().includes(normalizedEmail) ? "admin" : "user";

  if (!user) {
    user = await User.create({
      name: payload.name || normalizedEmail.split("@")[0],
      email: normalizedEmail,
      googleId: payload.sub,
      authProvider: "google",
      isEmailVerified: true,
      role
    });
  } else {
    user.googleId = payload.sub;
    user.authProvider = "google";
    user.isEmailVerified = true;
    if (role === "admin") user.role = role;
    if (!user.name && payload.name) user.name = payload.name;
    await user.save();
  }

  return createSession(user);
}

export { verifyLoginOtp as verifyOtp };
export { publicUser };