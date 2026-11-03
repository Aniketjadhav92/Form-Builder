import SubscriptionPlan from "../models/SubscriptionPlan.js";

export const DEFAULT_PLANS = [
  { key: "free", name: "Free", tagline: "For individuals getting started.", priceMonthly: 0, priceAnnual: 0, responsesLimit: 1000, storageLimitMb: 100, features: ["Unlimited draft forms", "Basic customization", "Community support"], sortOrder: 0 },
  { key: "pro", name: "Pro", tagline: "For professionals building polished workflows.", priceMonthly: 2799, priceAnnual: 2239, responsesLimit: 10000, storageLimitMb: 1024, isPopular: true, features: ["Remove branding", "Advanced logic", "File uploads", "Priority support"], sortOrder: 1 },
  { key: "team", name: "Team", tagline: "For teams managing high-volume forms.", priceMonthly: 7499, priceAnnual: 5999, responsesLimit: 50000, storageLimitMb: 20480, features: ["Team collaboration", "Granular access control", "Custom domains", "SLA support"], sortOrder: 2 }
];

export async function seedPlans() {
  for (const plan of DEFAULT_PLANS) {
    await SubscriptionPlan.updateOne({ key: plan.key }, { $setOnInsert: plan }, { upsert: true });
  }
}
