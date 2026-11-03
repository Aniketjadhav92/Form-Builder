import User from "../models/User.js";

export async function requireAdmin(req, res, next) {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ success: false, error: "Authentication required." });
    const user = await User.findById(userId).select("-password");
    if (!user || user.role !== "admin") {
      return res.status(403).json({ success: false, error: "Administrator access required." });
    }
    req.currentUser = user;
    next();
  } catch (error) {
    next(error);
  }
}
