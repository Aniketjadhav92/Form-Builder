import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, Lock, Mail, User, Eye, EyeOff, CheckCircle2, RotateCw, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useNavigate } from "react-router-dom";
import { api, saveSession } from "@/lib/api";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";

const ADMIN_HOME = "/admin/templates";
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || "";

export default function Register() {
  const navigate = useNavigate();

  // Registration Form State
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Workflow Step: "form" | "verify"
  const [step, setStep] = useState("form");

  // 6-digit OTP State
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const otpInputRefs = useRef([]);

  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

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

  // Google sign-up bypasses email verification (Google emails are pre-verified)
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
      setError(err.message || "Google sign-up failed. Please try again.");
    } finally {
      setGoogleLoading(false);
    }
  };

  // Step 1: Submit Details -> Move to Verification Step
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      setLoading(false);
      return;
    }

    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();

    try {
      // Backend creates account with isVerified: false and sends verification OTP/email
      await api.register({
        name: fullName,
        email: email.trim().toLowerCase(),
        password
      });

      // Move to Verification Step!
      setStep("verify");
      setSuccessMsg(`We sent a 6-digit code to ${email.trim()}`);
    } catch (err) {
      setError(err.message || "Could not create your account. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // OTP Input handlers (auto-focus next box & backspace support)
  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  // Step 2: Submit Verification Code
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    const code = otp.join("");
    if (code.length < 6) {
      setError("Please enter the complete 6-digit code.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Call verification endpoint
      const data = await api.verifyEmail({
        email: email.trim().toLowerCase(),
        code
      });

      // Verification complete -> Login and enter app!
      handleAuthSuccess(data);
    } catch (err) {
      setError(err.message || "Invalid or expired code. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Resend code
  const handleResendCode = async () => {
    setResending(true);
    setError("");
    try {
      await api.resendVerification({ email: email.trim().toLowerCase() });
      setSuccessMsg("A new verification code has been sent!");
    } catch (err) {
      setError(err.message || "Could not resend code. Please try again.");
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-primary-50/40 px-4 py-8">
      {/* Background Ambient Glow */}

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-[400px] rounded-2xl sm:rounded-3xl border border-primary-100/80 bg-white/85 p-6 sm:p-7 shadow-xl shadow-primary-500/5 backdrop-blur-xl"
      >
        <AnimatePresence mode="wait">
          {step === "form" ? (
            /* STEP 1: REGISTRATION FORM */
            <motion.div
              key="step-form"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
            >
              {/* Header */}
              <div className="flex flex-col items-center text-center">
                <Link to="/" className="group mb-2 flex items-center gap-2 cursor-pointer">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary-600 shadow-sm shadow-primary-500/20 transition-transform group-hover:scale-105">
                    <Sparkles className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-xl font-black tracking-tight text-slate-900">
                    LoyaNox
                  </span>
                </Link>
                <h1 className="text-xl font-bold tracking-tight text-slate-900">
                  Create your account
                </h1>
                <p className="mt-0.5 text-xs text-slate-500">
                  Start building modern forms in minutes
                </p>
              </div>

              {/* Error Notification */}
              {error && (
                <div
                  role="alert"
                  className="mt-3 p-2.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl font-medium text-center"
                >
                  {error}
                </div>
              )}

              {/* Google Sign Up */}
              <div className="mt-4">
                <div className="group relative w-full overflow-hidden rounded-xl">
                  <div className="flex h-9.5 w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200/90 bg-white px-4 text-xs font-semibold text-slate-700 shadow-2xs transition-all group-hover:bg-slate-50 group-hover:border-slate-300 group-active:scale-[0.99] select-none">
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0">
                      <path fill="#4285F4" d="M21.35 12.23c0-.72-.06-1.42-.18-2.09H12v3.96h5.24a4.48 4.48 0 0 1-1.94 2.94v2.45h3.14c1.84-1.7 2.91-4.2 2.91-7.26Z" />
                      <path fill="#34A853" d="M12 21.5c2.63 0 4.84-.87 6.45-2.36l-3.14-2.45c-.87.58-1.98.92-3.31.92-2.54 0-4.7-1.72-5.47-4.03H3.28v2.53A9.74 9.74 0 0 0 12 21.5Z" />
                      <path fill="#FBBC05" d="M6.53 13.58A5.85 5.85 0 0 1 6.23 12c0-.55.1-1.08.3-1.58V7.89H3.28A9.75 9.75 0 0 0 2.25 12c0 1.57.38 3.05 1.03 4.11l3.25-2.53Z" />
                      <path fill="#EA4335" d="M12 6.39c1.43 0 2.71.49 3.72 1.46l2.79-2.79C16.84 3.47 14.63 2.5 12 2.5a9.74 9.74 0 0 0-8.72 5.39l3.25 2.53C7.3 8.11 9.46 6.39 12 6.39Z" />
                    </svg>
                    <span>Sign up with Google</span>
                  </div>

                  {GOOGLE_CLIENT_ID ? (
                    <div className="absolute inset-0 z-10 opacity-0 cursor-pointer overflow-hidden rounded-xl [&>div]:h-full [&>div]:w-full [&>div>iframe]:!w-full [&>div>iframe]:!h-full [&>div>iframe]:!scale-150">
                      <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
                        <GoogleLogin
                          width="100%"
                          shape="rectangular"
                          size="large"
                          onSuccess={handleGoogleSuccess}
                          onError={() => setError("Google sign-up failed. Please try again.")}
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
                  <p className="mt-1.5 text-center text-[11px] text-slate-400 font-medium">Signing up with Google...</p>
                )}
              </div>

              {/* Divider */}
              <div className="my-3 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                <span className="h-px flex-1 bg-slate-200/80" />
                Or sign up with email
                <span className="h-px flex-1 bg-slate-200/80" />
              </div>

              {/* Registration Form */}
              <form onSubmit={handleRegisterSubmit} className="space-y-2.5">
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slate-700">First Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                      <Input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        required
                        placeholder="John"
                        className="h-9 pl-9 border-slate-200 bg-slate-50/50 text-xs focus-visible:border-primary-500 focus-visible:ring-1 focus-visible:ring-primary-500/30 rounded-xl"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slate-700">Last Name</label>
                    <Input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                      placeholder="Doe"
                      className="h-9 px-3 border-slate-200 bg-slate-50/50 text-xs focus-visible:border-primary-500 focus-visible:ring-1 focus-visible:ring-primary-500/30 rounded-xl"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-700">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="name@example.com"
                      className="h-9 pl-9 border-slate-200 bg-slate-50/50 text-xs focus-visible:border-primary-500 focus-visible:ring-1 focus-visible:ring-primary-500/30 rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slate-700">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                      <Input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        placeholder="••••••••"
                        className="h-9 pl-9 pr-8 border-slate-200 bg-slate-50/50 text-xs focus-visible:border-primary-500 focus-visible:ring-1 focus-visible:ring-primary-500/30 rounded-xl"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((s) => !s)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slate-700">Confirm</label>
                    <Input
                      type={showPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      placeholder="••••••••"
                      className="h-9 px-3 border-slate-200 bg-slate-50/50 text-xs focus-visible:border-primary-500 focus-visible:ring-1 focus-visible:ring-primary-500/30 rounded-xl"
                    />
                  </div>
                </div>

                {confirmPassword && password !== confirmPassword && (
                  <p className="text-[11px] font-medium text-red-600">Passwords do not match.</p>
                )}

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-9.5 mt-1.5 gap-2 rounded-xl bg-primary-500 text-xs font-bold text-white shadow-md shadow-primary-500/20 hover:shadow-lg hover:shadow-primary-500/30 transition-all cursor-pointer active:scale-95 disabled:opacity-50"
                >
                  <span>{loading ? "Sending Code..." : "Continue"}</span>
                  {!loading && <ArrowRight className="h-3.5 w-3.5" />}
                </Button>
              </form>

              <div className="mt-3.5 text-center text-xs text-slate-500">
                Already have an account?{" "}
                <Link to="/login" className="font-semibold text-primary-600 hover:underline">
                  Log in
                </Link>
              </div>
            </motion.div>
          ) : (
            /* STEP 2: VERIFICATION OTP SCREEN */
            <motion.div
              key="step-verify"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="text-center"
            >
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-100 text-primary-600 mb-3 shadow-inner">
                <Mail className="h-5 w-5" />
              </div>

              <h2 className="text-xl font-bold tracking-tight text-slate-900">
                Verify your email
              </h2>
              <p className="mt-1 text-xs text-slate-500 leading-relaxed px-2">
                We sent a 6-digit confirmation code to:
                <br />
                <span className="font-semibold text-slate-800">{email}</span>
              </p>

              {/* Status Notifications */}
              {error && (
                <div role="alert" className="mt-3 p-2.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl font-medium">
                  {error}
                </div>
              )}
              {successMsg && !error && (
                <div className="mt-3 p-2.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs rounded-xl font-medium flex items-center justify-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              {/* 6-Digit OTP Box Form */}
              <form onSubmit={handleVerifyOtp} className="mt-5 space-y-4">
                <div className="flex justify-center gap-2">
                  {otp.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => (otpInputRefs.current[idx] = el)}
                      type="text"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e.key)}
                      autoFocus={idx === 0}
                      className="h-11 w-11 text-center font-mono text-base font-bold text-slate-900 border border-slate-200 rounded-xl bg-slate-50/50 focus:border-primary-500 focus:ring-1 focus:ring-primary-500/30 focus:outline-none transition shadow-2xs"
                    />
                  ))}
                </div>

                <Button
                  type="submit"
                  disabled={loading || otp.join("").length < 6}
                  className="w-full h-9.5 gap-2 rounded-xl bg-primary-500 text-xs font-bold text-white shadow-md shadow-primary-500/20 hover:shadow-lg hover:shadow-primary-500/30 transition-all cursor-pointer active:scale-95 disabled:opacity-50"
                >
                  <span>{loading ? "Verifying..." : "Verify & Enter Workspace"}</span>
                  {!loading && <ArrowRight className="h-3.5 w-3.5" />}
                </Button>
              </form>

              {/* Resend & Back controls */}
              <div className="mt-4 flex flex-col items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={handleResendCode}
                  disabled={resending}
                  className="inline-flex items-center gap-1.5 font-semibold text-primary-600 hover:text-primary-700 hover:underline cursor-pointer disabled:opacity-50"
                >
                  <RotateCw className={`h-3 w-3 ${resending ? "animate-spin" : ""}`} />
                  <span>{resending ? "Resending..." : "Didn't receive code? Resend"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setStep("form");
                    setError("");
                    setSuccessMsg("");
                  }}
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-slate-600 mt-1 cursor-pointer"
                >
                  <ArrowLeft className="h-3 w-3" />
                  <span>Change email address</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}