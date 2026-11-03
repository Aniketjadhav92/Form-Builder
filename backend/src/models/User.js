import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    password: { type: String, required: false, select: false },
    googleId: { type: String, unique: true, sparse: true, index: true },
    authProvider: { type: String, enum: ["password", "google"], default: "password" },
    role: { type: String, enum: ["user", "admin"], default: "user", index: true },
    plan: { type: String, default: "free" },
    subscriptionStatus: { type: String, enum: ["none", "trialing", "active", "past_due", "canceled"], default: "none" },
    subscriptionEndsAt: { type: Date, default: null },

    // Verification & OTP fields (inside the schema)
    isEmailVerified: {
      type: Boolean,
      default: false
    },
    otpHash: {
      type: String,
      select: false
    },
    otpExpires: {
      type: Date,
      select: false
    }
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", userSchema);