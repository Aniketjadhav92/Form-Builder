import mongoose from "mongoose";

const planSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    tagline: { type: String, default: "" },
    priceMonthly: { type: Number, default: 0, min: 0 },
    priceAnnual: { type: Number, default: 0, min: 0 },
    currency: { type: String, default: "INR" },
    responsesLimit: { type: Number, default: 1000, min: 0 },
    storageLimitMb: { type: Number, default: 100 },
    features: { type: [mongoose.Schema.Types.Mixed], default: [] },
    isPopular: { type: Boolean, default: false },
    status: { type: String, enum: ["active", "inactive"], default: "active" },
    sortOrder: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.models.SubscriptionPlan || mongoose.model("SubscriptionPlan", planSchema);
