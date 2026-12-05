import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Lock, Mail, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { api, saveSession } from "@/lib/api";
import { GoogleLogin } from "@react-oauth/google";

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

  const handleGoogleSuccess = async (credentialResponse) => {
    setGoogleLoading(true);
    setError("");
    try {
      const idToken = credentialResponse?.credential;
      if (!idToken) throw new Error("No Google ID token received.");

      const data = await api.googleLogin({
        credential: idToken,
        idToken,
        token: idToken,
      });
      handleAuthSuccess(data);
    } catch (err) {
      setError(err.message || "Google sign-in failed. Please try again.");
    } finally {
      setGoogleLoading(false);
    }
  };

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
          <div
            role="alert"
            className="mt-3 p-2.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl font-medium text-center"
          >
            {error}
          </div>
        )}

        {/* Google Sign In */}
        <div className="mt-4 flex flex-col items-center">
          {GOOGLE_CLIENT_ID ? (
            <div className="w-full flex justify-center overflow-hidden rounded-xl">
              <GoogleLogin
                width="335"
                shape="rectangular"
                size="large"
                text="continue_with"
                onSuccess={handleGoogleSuccess}
                onError={() => setError("Google sign-in failed. Please try again.")}
                useOneTap={false}
              />
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setError("Google sign-in is not configured. Add VITE_GOOGLE_CLIENT_ID to frontend/.env.")}
              className="flex h-10 w-full items-center justify-center rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700"
            >
              Continue with Google
            </button>
          )}
          {googleLoading && (
            <p className="mt-1.5 text-center text-[11px] text-slate-400 font-medium">
              Signing in with Google...
            </p>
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