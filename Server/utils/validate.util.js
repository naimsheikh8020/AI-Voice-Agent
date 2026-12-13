import bcrypt from "bcryptjs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SALT_ROUNDS = 12;

export function isValidEmail(email) {
  return typeof email === "string" && EMAIL_RE.test(email.trim());
}

export function isValidPassword(password) {
  return typeof password === "string" && password.length >= 8;
}

export function isValidName(name) {
  return typeof name === "string" && name.trim().length >= 2;
}

export function hashPassword(plain) {
  return bcrypt.hash(plain, SALT_ROUNDS);
}

export function checkPassword(plain, storedHash) {
  if (!storedHash) return Promise.resolve(false);
  return bcrypt.compare(plain, storedHash);
}