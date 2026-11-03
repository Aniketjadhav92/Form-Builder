import jwt from "jsonwebtoken";

function getSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) throw new Error("JWT_SECRET must be configured with at least 32 characters.");
  return secret;
}

export function signToken(payload, expiresIn = process.env.JWT_EXPIRES_IN || "7d") {
  return jwt.sign(payload, getSecret(), { expiresIn, issuer: "loyanox-api", audience: "loyanox-client" });
}

export function verifyJwt(token) {
  return jwt.verify(token, getSecret(), { issuer: "loyanox-api", audience: "loyanox-client" });
}
