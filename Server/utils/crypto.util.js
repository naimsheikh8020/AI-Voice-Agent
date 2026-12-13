import crypto from "crypto";

export function hashWithSalt(plain) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.createHmac("sha256", salt).update(plain).digest("hex");
  return `${salt}:${hash}`;
}

export function verifyWithSalt(plain, stored) {
  if (!stored || !stored.includes(":")) return false;
  const [salt, storedHash] = stored.split(":");
  const computed = crypto.createHmac("sha256", salt).update(plain).digest("hex");
  const a = Buffer.from(computed, "hex");
  const b = Buffer.from(storedHash, "hex");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}