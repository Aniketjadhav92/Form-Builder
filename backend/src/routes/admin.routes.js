import { Router } from "express";
import { verifyToken } from "../middleware/auth.middleware.js";
import { requireAdmin } from "../middleware/admin.middleware.js";

import {
  listAdminTemplates,
  createTemplate,
  updateTemplate,
  deleteTemplate,
} from "../controllers/templateController.js";

import {
  listAdminPlans,
  upsertAdminPlan,
  deleteAdminPlan,
  listAdminSubscriptions,
  assignAdminSubscription,
} from "../controllers/subscriptionController.js";

import User from "../models/User.js";
import { Form } from "../models/Form.js"; // 👈 Added Form model for dashboard stats

const router = Router();

// Protect all admin routes
router.use(verifyToken, requireAdmin);

// ==========================================
// GET /api/admin/stats - Dashboard Metrics
// ==========================================
router.get("/stats", async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalForms = await Form.countDocuments();
    const activeAdmins = await User.countDocuments({ role: "admin" });
    const recentUsers = await User.find()
      .select("-password -otpHash -otpExpires")
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalForms,
        activeAdmins,
      },
      recentUsers,
    });
  } catch (err) {
    console.error("Failed to fetch admin stats:", err);
    res.status(500).json({
      success: false,
      message: "Failed to fetch admin stats.",
    });
  }
});

// GET /api/admin/users - Fetch all users[cite: 5]
router.get("/users", async (req, res) => {
  try {
    const users = await User.find({})
      .select("-password -otpHash -otpExpires")
      .sort({ createdAt: -1 });

    const formatted = users.map((u) => ({
      id: u._id,
      name: u.name,
      email: u.email,
      role: u.plan
        ? u.plan.charAt(0).toUpperCase() + u.plan.slice(1)
        : "Free",
      systemRole: u.role,
      authProvider: u.authProvider || "password",
      status: u.status || "Active",
      joined: u.createdAt
        ? new Date(u.createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric",
          })
        : null,
    }));

    res.json({
      success: true,
      users: formatted,
    });
  } catch (err) {
    console.error("Failed to fetch users:", err);

    res.status(500).json({
      success: false,
      message: "Failed to fetch users.",
    });
  }
});

// PUT /api/admin/users/:id/status - Update user status[cite: 5]
router.put("/users/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    // Validate status
    if (!["Active", "Suspended"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be Active or Suspended.",
      });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { $set: { status } },
      { new: true, runValidators: true }
    ).select("-password -otpHash -otpExpires");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    res.json({
      success: true,
      user,
    });
  } catch (err) {
    console.error("Failed to update user status:", err);

    res.status(500).json({
      success: false,
      message: "Failed to update user status.",
    });
  }
});

// Template management[cite: 5]
router.get("/templates", listAdminTemplates);
router.post("/templates", createTemplate);
router.put("/templates/:id", updateTemplate);
router.delete("/templates/:id", deleteTemplate);

// Subscription plan management[cite: 5]
router.get("/plans", listAdminPlans);
router.put("/plans/:key", upsertAdminPlan);
router.delete("/plans/:key", deleteAdminPlan);

// User subscription management[cite: 5]
router.get("/subscriptions", listAdminSubscriptions);
router.put("/subscriptions", assignAdminSubscription);

export default router;