import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Lock, Mail, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { api, saveSession } from "@/lib/api";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";

const ADMIN_HOME = "/admin/templates";
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || "";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState(() => location.state?.email || "");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAuthSuccess = (data) => {
    saveSession(data);
    if (data.user?.role === "admin") {
      navigate(ADMIN_HOME, { replace: true });
    } else if (localStorage.getItem("pendingTemplate")) {
      navigate("/create-form", { replace: true });
    } else {
      navigate("/", { replace: true });
    }
  };

  // Google Sign-In (Instant)
  const handleGoogleSuccess = async (credentialResponse) => {
    setGoogleLoading(true);
    setError("");
    try {
      const rawCredential = credentialResponse?.credential || credentialResponse;
      const payload =
        typeof rawCredential === "object"
          ? rawCredential
          : { credential: rawCredential, idToken: rawCredential, token: rawCredential };

      const data = await api.googleLogin(payload);
      handleAuthSuccess(data);
    } catch (err) {
      setError(err.message || "Google sign-in failed. Please try again.");
    } finally {
      setGoogleLoading(false);
    }
  };

  // Direct Login (No OTP required on login)
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await api.login({ email: email.trim(), password });
      handleAuthSuccess(res);
    } catch (err) {
      setError(err.message || "Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-primary-50/40 px-4 py-8">
      {/* Background Ambient Glow */}

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-[385px] rounded-2xl sm:rounded-3xl border border-primary-100/80 bg-white/85 p-6 sm:p-7 shadow-xl shadow-primary-500/5 backdrop-blur-xl"
      >
        <div className="flex flex-col items-center text-center">
          <Link to="/" className="group mb-2.5 flex items-center gap-2 cursor-pointer">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary-600 shadow-sm shadow-primary-500/20 transition-transform group-hover:scale-105">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="text-xl font-black tracking-tight text-slate-900">
              LoyaNox
            </span>
          </Link>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            Welcome back
          </h1>
          <p className="mt-0.5 text-xs text-slate-500">
            Enter your details to sign in
          </p>
        </div>

        {error && (
          <div role="alert" className="mt-3 p-2.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl font-medium text-center">
            {error}
          </div>
        )}

        {/* Google Sign In */}
        <div className="mt-4">
          <div className="group relative w-full overflow-hidden rounded-xl">
            <div className="flex h-10 w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200/90 bg-white px-4 text-xs font-semibold text-slate-700 shadow-2xs transition-all group-hover:bg-slate-50 group-hover:border-slate-300 group-active:scale-[0.99] select-none">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0">
                <path fill="#4285F4" d="M21.35 12.23c0-.72-.06-1.42-.18-2.09H12v3.96h5.24a4.48 4.48 0 0 1-1.94 2.94v2.45h3.14c1.84-1.7 2.91-4.2 2.91-7.26Z" />
                <path fill="#34A853" d="M12 21.5c2.63 0 4.84-.87 6.45-2.36l-3.14-2.45c-.87.58-1.98.92-3.31.92-2.54 0-4.7-1.72-5.47-4.03H3.28v2.53A9.74 9.74 0 0 0 12 21.5Z" />
                <path fill="#FBBC05" d="M6.53 13.58A5.85 5.85 0 0 1 6.23 12c0-.55.1-1.08.3-1.58V7.89H3.28A9.75 9.75 0 0 0 2.25 12c0 1.57.38 3.05 1.03 4.11l3.25-2.53Z" />
                <path fill="#EA4335" d="M12 6.39c1.43 0 2.71.49 3.72 1.46l2.79-2.79C16.84 3.47 14.63 2.5 12 2.5a9.74 9.74 0 0 0-8.72 5.39l3.25 2.53C7.3 8.11 9.46 6.39 12 6.39Z" />
              </svg>
              <span>Continue with Google</span>
            </div>

            {GOOGLE_CLIENT_ID ? (
              <div className="absolute inset-0 z-10 opacity-0 cursor-pointer overflow-hidden rounded-xl [&>div]:h-full [&>div]:w-full [&>div>iframe]:!w-full [&>div>iframe]:!h-full [&>div>iframe]:!scale-150">
                <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
                  <GoogleLogin
                    width="100%"
                    shape="rectangular"
                    size="large"
                    onSuccess={handleGoogleSuccess}
                    onError={() => setError("Google sign-in failed. Please try again.")}
                    useOneTap={false}
                  />
                </GoogleOAuthProvider>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setError("Google sign-in is not configured. Add VITE_GOOGLE_CLIENT_ID to frontend/.env.")}
                className="absolute inset-0 z-10 opacity-0 cursor-pointer"
              />
            )}
          </div>
          {googleLoading && (
            <p className="mt-1.5 text-center text-[11px] text-slate-400 font-medium">Signing in with Google...</p>
          )}
        </div>

        <div className="my-3.5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          <span className="h-px flex-1 bg-slate-200/80" />
          Or sign in with email
          <span className="h-px flex-1 bg-slate-200/80" />
        </div>

        <form onSubmit={handleLoginSubmit} className="space-y-3">
          <div className="space-y-1">
            <label htmlFor="login-email" className="text-[11px] font-semibold text-slate-700">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <Input
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="name@example.com"
                className="h-9 pl-9 border-slate-200 bg-slate-50/50 text-xs focus-visible:border-primary-500 focus-visible:ring-1 focus-visible:ring-primary-500/30 rounded-xl"
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label htmlFor="login-password" className="text-[11px] font-semibold text-slate-700">
                Password
              </label>
              <a href="#" className="text-[11px] font-semibold text-primary-600 hover:text-primary-700 hover:underline">
                Forgot password?
              </a>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <Input
                id="login-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="h-9 pl-9 pr-9 border-slate-200 bg-slate-50/50 text-xs focus-visible:border-primary-500 focus-visible:ring-1 focus-visible:ring-primary-500/30 rounded-xl"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full h-9.5 mt-1.5 gap-2 rounded-xl bg-primary-500 text-xs font-bold text-white shadow-md shadow-primary-500/20 hover:shadow-lg hover:shadow-primary-500/30 transition-all cursor-pointer active:scale-95 disabled:opacity-50"
          >
            <span>{loading ? "Signing in..." : "Sign In"}</span>
            {!loading && <ArrowRight className="h-3.5 w-3.5" />}
          </Button>
        </form>

        <div className="mt-3.5 text-center text-xs text-slate-500">
          Don&apos;t have an account?{" "}
          <Link to="/register" className="font-semibold text-primary-600 hover:underline">
            Sign up for free
          </Link>
        </div>
      </motion.div>
    </div>
  );
}