import SubscriptionPlan from "../models/SubscriptionPlan.js";
import Subscription from "../models/Subscription.js";
import User from "../models/User.js";
import { DEFAULT_PLANS } from "../config/planSeed.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ok, fail } from "../utils/apiResponse.js";

export const listPlans = asyncHandler(async (req, res) => {
  let plans = await SubscriptionPlan.find({ status: "active" }).sort({ sortOrder: 1 }).lean();
  if (!plans.length) plans = DEFAULT_PLANS;
  ok(res, { plans });
});

export const getMySubscription = asyncHandler(async (req, res) => {
  const subscription = await Subscription.findOne({ userId: req.user.id }).lean();
  const user = await User.findById(req.user.id).select("plan subscriptionStatus subscriptionEndsAt").lean();
  ok(res, { subscription, account: user });
});

export const listAdminPlans = asyncHandler(async (req, res) => {
  const plans = await SubscriptionPlan.find().sort({ sortOrder: 1 }).lean();
  ok(res, { plans: plans.length ? plans : DEFAULT_PLANS });
});

export const upsertAdminPlan = asyncHandler(async (req, res) => {
  const { key, ...payload } = req.body;
  if (!key?.trim() || !payload.name?.trim()) return fail(res, "Plan key and name are required.", 400);
  const plan = await SubscriptionPlan.findOneAndUpdate({ key: key.toLowerCase().trim() }, { ...payload, key: key.toLowerCase().trim() }, { upsert: true, new: true, setDefaultsOnInsert: true });
  ok(res, { plan });
});

export const deleteAdminPlan = asyncHandler(async (req, res) => {
  if (req.params.key === "free") return fail(res, "The free plan cannot be deleted.", 400);
  await SubscriptionPlan.findOneAndUpdate({ key: req.params.key }, { status: "inactive" });
  ok(res, { message: "Plan deactivated." });
});

export const listAdminSubscriptions = asyncHandler(async (req, res) => {
  const subscriptions = await Subscription.find().populate("userId", "name email").sort({ createdAt: -1 }).lean();
  ok(res, { subscriptions });
});

export const assignAdminSubscription = asyncHandler(async (req, res) => {
  const { email, planKey, billingCycle = "monthly", status = "active", currentPeriodEnd = null } = req.body;
  const user = await User.findOne({ email: email?.trim().toLowerCase() });
  if (!user) return fail(res, "User not found.", 404);
  const subscription = await Subscription.findOneAndUpdate(
    { userId: user._id },
    { userId: user._id, planKey, billingCycle, status, currentPeriodEnd },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
  await User.updateOne({ _id: user._id }, { plan: planKey, subscriptionStatus: status, subscriptionEndsAt: currentPeriodEnd });
  ok(res, { subscription });
});
