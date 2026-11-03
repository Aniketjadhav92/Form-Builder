import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true, index: true },
    planKey: { type: String, required: true, lowercase: true, trim: true },
    status: { type: String, enum: ["trialing", "active", "past_due", "canceled"], default: "active", index: true },
    billingCycle: { type: String, enum: ["monthly", "annual"], default: "monthly" },
    provider: { type: String, enum: ["internal", "stripe", "razorpay"], default: "internal" },
    providerSubscriptionId: { type: String, default: null },
    currentPeriodStart: { type: Date, default: Date.now },
    currentPeriodEnd: { type: Date, default: null },
    cancelAtPeriodEnd: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.models.Subscription || mongoose.model("Subscription", subscriptionSchema);
