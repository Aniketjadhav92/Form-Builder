export function validateRegisterInput({ email, password }) {
  if (!email || !password) {
    return "Email and password are required.";
  }
  if (password.length < 6) {
    return "Password must be at least 6 characters.";
  }
  return null;
}

export function validateLoginInput({ email, password }) {
  if (!email || !password) {
    return "Email and password are required.";
  }
  return null;
}
