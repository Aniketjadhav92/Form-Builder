// Backend address. A trailing slash or "/api" in VITE_API_URL is tolerated.
const RAW_API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").trim();
export const API_TARGET_URL = RAW_API_URL.replace(/\/+$/, "").replace(/\/api$/i, "");

// In `npm run dev`, calls to a local backend go through Vite's proxy (see vite.config.js),
// so the browser never has to pass a CORS check. Production uses the real URL directly.
const IS_LOCAL_TARGET = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(API_TARGET_URL);
export const API_BASE_URL = import.meta.env.DEV && IS_LOCAL_TARGET ? "" : API_TARGET_URL;

function clearSession() {
  ["token", "userName", "userEmail", "userPlan", "userRole"].forEach((key) => localStorage.removeItem(key));
  window.dispatchEvent(new Event("auth-change"));
}

async function request(path, { auth = false, headers = {}, ...options } = {}) {
  const finalHeaders = { "Content-Type": "application/json", ...headers };
  const token = localStorage.getItem("token");
  if (auth && token) finalHeaders.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers: finalHeaders });
  } catch {
    throw new Error(
      `Cannot reach the backend at ${API_TARGET_URL}. Start the server and make sure it allows requests from ${window.location.origin}.`
    );
  }

  const text = await response.text();
  let data = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { raw: text };
  }

  if (!response.ok) {
    if (response.status === 401) clearSession();
    // Vite's dev proxy answers 500 with an empty body when nothing is listening on the backend port.
    const backendDown = [502, 503, 504].includes(response.status) || (response.status === 500 && !text);
    throw new Error(
      data.error ||
        data.message ||
        (backendDown
          ? `The backend is not responding at ${API_TARGET_URL}. Make sure it is running.`
          : `Request failed with status ${response.status}`)
    );
  }

  if (typeof data.raw === "string" && /^\s*</.test(data.raw)) {
    throw new Error(`The server at ${API_TARGET_URL} returned a web page instead of JSON. Check VITE_API_URL.`);
  }
  return data;
}

export function saveSession(session) {
  // Support both shapes: { token, user } or { success: true, token, user }
  const token = session?.token || session?.data?.token;
  const user = session?.user || session?.data?.user;

  if (!token) throw new Error("The server did not return a valid session token.");

  localStorage.setItem("token", token);
  if (user) {
    localStorage.setItem("userName", user.name || "User");
    localStorage.setItem("userEmail", user.email || "");
    localStorage.setItem("userPlan", user.plan || "free");
    localStorage.setItem("userRole", user.role || "user");
  }
  window.dispatchEvent(new Event("auth-change"));
}

export const api = {
  // Authentication
  login: (payload) => request("/api/login", { method: "POST", body: JSON.stringify(payload) }),
  googleLogin: (payload) => {
    const body =
      typeof payload === "object" && payload !== null
        ? {
            ...(payload.access_token || payload.accessToken
              ? { access_token: payload.access_token || payload.accessToken }
              : {}),
            ...(payload.credential || payload.idToken || payload.token
              ? { credential: payload.credential || payload.idToken || payload.token }
              : {}),
          }
        : { credential: payload };

    return request("/api/auth/google", {
      method: "POST",
      body: JSON.stringify(body),
    });
  },
  register: (payload) => request("/api/register", { method: "POST", body: JSON.stringify(payload) }),

  // OTP Verification (supports both verifyEmail and verifyOtp)
  verifyOtp: (payload) => request("/api/verify-otp", { method: "POST", body: JSON.stringify(payload) }),
  verifyEmail: (payload) => request("/api/verify-otp", { method: "POST", body: JSON.stringify(payload) }),
  resendOtp: (payload) => request("/api/resend-otp", { method: "POST", body: JSON.stringify(payload) }),
  resendVerification: (payload) => request("/api/resend-otp", { method: "POST", body: JSON.stringify(payload) }),

  me: () => request("/api/me", { auth: true }),

  // Forms
  createDraft: () => request("/api/forms/create", { method: "POST", auth: true }),
  getForm: (id) => request(`/api/forms/${encodeURIComponent(id)}`),
  updateForm: (id, payload) => request(`/api/forms/${encodeURIComponent(id)}`, { method: "PUT", auth: true, body: JSON.stringify(payload) }),
  publishForm: (payload) => request("/api/publish", { method: "POST", auth: true, body: JSON.stringify(payload) }),
  submitForm: (payload) => request("/api/submit", { method: "POST", body: JSON.stringify(payload) }),

  // Templates & Plans
  listTemplates: () => request("/api/templates"),
  getTemplate: (slug) => request(`/api/templates/${encodeURIComponent(slug)}`),
  listPlans: () => request("/api/plans"),
  mySubscription: () => request("/api/subscriptions/me", { auth: true }),

  // Admin
  admin: {
    listUsers: () => request("/api/admin/users", { auth: true }),
    updateUserStatus: (id, status) => request(`/api/admin/users/${id}/status`, { method: "PUT", auth: true, body: JSON.stringify({ status }) }),
    listTemplates: () => request("/api/admin/templates", { auth: true }),
    createTemplate: (payload) => request("/api/admin/templates", { method: "POST", auth: true, body: JSON.stringify(payload) }),
    updateTemplate: (id, payload) => request(`/api/admin/templates/${id}`, { method: "PUT", auth: true, body: JSON.stringify(payload) }),
    deleteTemplate: (id) => request(`/api/admin/templates/${id}`, { method: "DELETE", auth: true }),
    listPlans: () => request("/api/admin/plans", { auth: true }),
    savePlan: (key, payload) => request(`/api/admin/plans/${encodeURIComponent(key)}`, { method: "PUT", auth: true, body: JSON.stringify({ key, ...payload }) }),
    deletePlan: (key) => request(`/api/admin/plans/${encodeURIComponent(key)}`, { method: "DELETE", auth: true }),
    listSubscriptions: () => request("/api/admin/subscriptions", { auth: true }),
    assignSubscription: (payload) => request("/api/admin/subscriptions", { method: "PUT", auth: true, body: JSON.stringify(payload) }),
  },
};