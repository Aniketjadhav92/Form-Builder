import { verifyJwt } from "../lib/jwt.js";

export function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization || "";
  if (!authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ success: false, error: "Authentication required." });
  }
  const token = authHeader.slice(7).trim();
  if (!token) return res.status(401).json({ success: false, error: "Authentication required." });
  try {
    const verified = verifyJwt(token);
    req.user = { id: verified.id, role: verified.role || "user" };
    next();
  } catch {
    return res.status(401).json({ success: false, error: "Invalid or expired token." });
  }
}
