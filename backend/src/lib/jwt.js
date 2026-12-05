import jwt from "jsonwebtoken";

function getSecret() {
  const secret = String(process.env.JWT_SECRET || "").trim();
  if (!secret) {
    throw new Error("JWT_SECRET is not configured on the server.");
  }
  return secret;
}

function resolveExpiresIn(rawValue, fallback = "7d") {
  if (typeof rawValue === "number" && Number.isFinite(rawValue) && rawValue > 0) {
    return rawValue;
  }
  const cleaned = String(rawValue ?? "")
    .split("#")[0]
    .trim()
    .replace(/^["']|["']$/g, "")
    .trim();

  if (!cleaned) return fallback;
  if (/^\d+$/.test(cleaned)) return Number(cleaned);
  if (/^\d+(\.\d+)?\s*(ms|s|sec|secs|second|seconds|m|min|mins|minute|minutes|h|hr|hrs|hour|hours|d|day|days|w|week|weeks|y|yr|yrs|year|years)$/i.test(cleaned)) {
    return cleaned;
  }
  return fallback;
}

export function signToken(payload, expiresIn = process.env.JWT_EXPIRES_IN) {
  return jwt.sign(payload, getSecret(), {
    expiresIn: resolveExpiresIn(expiresIn, "7d"),
    issuer: "loyanox-api",
    audience: "loyanox-client",
  });
}

export function verifyJwt(token) {
  return jwt.verify(token, getSecret(), {
    issuer: "loyanox-api",
    audience: "loyanox-client",
  });
}

export const verifyToken = verifyJwt;