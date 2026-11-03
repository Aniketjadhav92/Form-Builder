import { useEffect, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronRight,
  Loader2,
  LogIn,
  LogOut,
  Mail,
  Menu,
  Plus,
  ShieldCheck,
  User,
  UserPlus,
  UserRound,
  X,
} from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";

const DEFAULT_USER = {
  name: "User",
  email: "",
  plan: "Free",
};

const navItems = [
  { title: "Home", link: "/" },
  { title: "Templates", link: "/templates" },
  { title: "Pricing", link: "/pricing" },
];

function getInitials(name = "User") {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || "U"
  );
}

function normalizePlan(plan) {
  if (!plan) return "Free";

  return String(plan)
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

export default function Navbar() {
  const navigate = useNavigate();
  const accountCardRef = useRef(null);

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showAccountCard, setShowAccountCard] = useState(false);

  const [userData, setUserData] = useState(DEFAULT_USER);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const syncSession = () => {
      const activeToken = localStorage.getItem("token");

      setToken(activeToken);

      if (!activeToken) {
        setUserData(DEFAULT_USER);
        setLoading(false);
        return;
      }

      setLoading(true);

      api
        .me()
        .then(({ user }) => {
          const nextUser = {
            name: user?.name || "User",
            email: user?.email || "",
            plan: user?.plan || "free",
          };

          setUserData(nextUser);

          if (user?.role) {
            localStorage.setItem("userRole", user.role);
          }

          if (user?.name) {
            localStorage.setItem("userName", user.name);
          }

          if (user?.email) {
            localStorage.setItem("userEmail", user.email);
          }

          if (user?.plan) {
            localStorage.setItem("userPlan", user.plan);
          }
        })
        .catch(() => {
          setUserData({
            name: localStorage.getItem("userName") || "User",
            email: localStorage.getItem("userEmail") || "",
            plan: localStorage.getItem("userPlan") || "free",
          });
        })
        .finally(() => {
          setLoading(false);
        });
    };

    syncSession();

    window.addEventListener("auth-change", syncSession);

    return () => {
      window.removeEventListener("auth-change", syncSession);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        accountCardRef.current &&
        !accountCardRef.current.contains(event.target)
      ) {
        setShowAccountCard(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setShowAccountCard(false);
        setOpen(false);
      }
    };

    if (showAccountCard || open) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [showAccountCard, open]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userName");
    localStorage.removeItem("userPlan");
    localStorage.removeItem("userRole");

    window.dispatchEvent(new Event("auth-change"));

    setToken(null);
    setUserData(DEFAULT_USER);
    setShowAccountCard(false);
    setOpen(false);

    navigate("/");
    window.location.reload();
  };

  const handleCreateForm = (event) => {
    event?.preventDefault();

    setOpen(false);
    setShowAccountCard(false);
    navigate("/create-form");
  };

  const handleNavigation = () => {
    setOpen(false);
    setShowAccountCard(false);
  };

  const initials = getInitials(userData.name);
  const formattedPlan = normalizePlan(userData.plan);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-slate-200/80 bg-white/95 py-1 shadow-sm backdrop-blur-md"
          : "border-transparent bg-white py-1.5"
      }`}
    >
      <div className="mx-auto flex h-12 max-w-6xl items-center justify-between px-6">
        {/* Brand and desktop navigation */}
        <div className="flex items-center gap-6">
          <Link
            to="/"
            onClick={handleNavigation}
            aria-label="LoyaNox home"
            className="group flex select-none items-center gap-2"
          >
            <svg
              width="130"
              height="38"
              viewBox="0 0 130 42"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-7 w-auto object-contain"
              aria-hidden="true"
            >
              <text
                x="0"
                y="27"
                fontFamily="system-ui, sans-serif"
                fontWeight="900"
                fontSize="23"
                fill="#18181b"
              >
                Loya
              </text>

              <text
                x="53"
                y="27"
                fontFamily="system-ui, sans-serif"
                fontWeight="900"
                fontSize="23"
                fill="#fbbf24"
              >
                Nox
              </text>

              <line
                x1="55"
                y1="33"
                x2="92"
                y2="33"
                stroke="#fbbf24"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              <line
                x1="55"
                y1="37"
                x2="104"
                y2="37"
                stroke="#fbbf24"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              <line
                x1="55"
                y1="41"
                x2="116"
                y2="41"
                stroke="#fbbf24"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.title}
                to={item.link}
                onClick={handleNavigation}
                className={({ isActive }) =>
                  `relative px-3 py-1.5 text-xs tracking-wide transition-colors duration-200 ${
                    isActive
                      ? "font-bold text-primary-600"
                      : "font-semibold text-slate-600 hover:text-slate-950"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.title}</span>

                    {isActive && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-1/2 h-0.5 w-1.5 -translate-x-1/2 rounded-full bg-primary-500"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <Button
            type="button"
            size="sm"
            onClick={handleCreateForm}
            className="h-9 gap-1.5 rounded-full bg-primary-500 px-4 text-xs font-bold tracking-wide text-white shadow-sm transition-all duration-200 hover:scale-[1.03] hover:bg-primary-600 active:scale-95"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={2.6} />
            Create form
          </Button>

          {token ? (
            <div className="relative" ref={accountCardRef}>
              {/* Account trigger */}
              <button
                type="button"
                onClick={() =>
                  setShowAccountCard((previousState) => !previousState)
                }
                aria-label="Open account menu"
                aria-haspopup="menu"
                aria-expanded={showAccountCard}
                className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 ${
                  showAccountCard
                    ? "border-primary-300 bg-primary-100 text-primary-700 shadow-sm"
                    : "border-slate-200 bg-white text-slate-600 hover:border-primary-300 hover:bg-primary-50 hover:text-primary-600"
                }`}
              >
                <User className="h-4 w-4" strokeWidth={2.2} />
              </button>

              <AnimatePresence>
                {showAccountCard && (
                  <motion.div
                    role="menu"
                    aria-label="Account menu"
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className="absolute right-0 top-[calc(100%+10px)] z-50 w-[286px] overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.14)]"
                  >
                    {/* User identity */}
                    <div className="flex items-center gap-3 px-4 py-4">
                      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-50 text-sm font-bold text-primary-700 ring-4 ring-primary-50/70">
                        {loading ? (
                          <Loader2 className="h-5 w-5 animate-spin" />
                        ) : (
                          initials
                        )}

                        {!loading && (
                          <span
                            className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500"
                            aria-label="Online"
                          />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-slate-900">
                          {userData.name}
                        </p>

                        <p className="mt-1 flex min-w-0 items-center gap-1.5 truncate text-xs text-slate-500">
                          <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400" />

                          <span className="truncate">
                            {userData.email || "No email available"}
                          </span>
                        </p>
                      </div>

                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                          showAccountCard ? "rotate-180" : ""
                        }`}
                      />
                    </div>

                    {/* Subscription information */}
                    <div className="border-y border-slate-100 bg-slate-50/70 px-4 py-3">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                          <ShieldCheck className="h-4 w-4 text-primary-600" />
                          <span>Subscription plan</span>
                        </div>

                        <span className="rounded-full border border-primary-200 bg-primary-50 px-2.5 py-1 text-[11px] font-bold capitalize text-primary-700">
                          {formattedPlan}
                        </span>
                      </div>
                    </div>

                    {/* View profile link */}
                    <div className="p-2">
                      <Link
                        to="/profile"
                        onClick={() => setShowAccountCard(false)}
                        className="flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-bold text-slate-600 transition-colors hover:bg-primary-50 hover:text-primary-600"
                      >
                        <span className="flex items-center gap-2">
                          <UserRound className="h-4 w-4" />
                          View profile
                        </span>

                        <ChevronRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    {/* Account status */}
                    <div className="flex items-center gap-2 border-t border-slate-100 px-4 py-3 text-xs text-slate-500">
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Account is active</span>
                    </div>

                    {/* Logout */}
                    <div className="px-3 pb-3">
                      <Button
                        type="button"
                        variant="outline"
                        role="menuitem"
                        onClick={handleLogout}
                        className="h-9 w-full justify-center gap-2 rounded-xl border-red-200 bg-white text-xs font-bold text-red-600 transition-all hover:border-red-500 hover:bg-red-500 hover:text-white"
                      >
                        <LogOut
                          className="h-3.5 w-3.5"
                          strokeWidth={2.2}
                        />
                        Sign out
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                onClick={handleNavigation}
                className="block"
              >
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-9 gap-1.5 rounded-full border-slate-200/80 bg-white px-3.5 text-xs font-semibold text-slate-700 shadow-none transition-all duration-200 hover:scale-[1.03] hover:border-primary-300 hover:bg-primary-50/50 hover:text-primary-600 active:scale-95"
                >
                  <LogIn className="h-3.5 w-3.5" strokeWidth={2} />
                  Login
                </Button>
              </Link>

              <Link
                to="/register"
                onClick={handleNavigation}
                className="block"
              >
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-9 gap-1.5 rounded-full border-slate-200/80 bg-white px-3.5 text-xs font-semibold text-slate-700 shadow-none transition-all duration-200 hover:scale-[1.03] hover:border-primary-300 hover:bg-primary-50/50 hover:text-primary-600 active:scale-95"
                >
                  <UserPlus className="h-3.5 w-3.5" strokeWidth={2} />
                  Sign up
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((previousState) => !previousState)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          className="rounded-lg p-1.5 text-slate-700 transition-all duration-200 hover:bg-primary-50 hover:text-primary-600 active:scale-90 md:hidden"
        >
          {open ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile navigation */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-b border-primary-100 bg-white px-6 py-4 shadow-lg md:hidden"
          >
            <nav aria-label="Mobile navigation" className="space-y-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.title}
                  to={item.link}
                  onClick={handleNavigation}
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-2 text-sm tracking-wide transition-all ${
                      isActive
                        ? "bg-primary-50 font-bold text-primary-600"
                        : "font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                    }`
                  }
                >
                  {item.title}
                </NavLink>
              ))}
            </nav>

            <div className="my-3 border-t border-slate-100" />

            <div className="space-y-3">
              <Button
                type="button"
                onClick={handleCreateForm}
                size="sm"
                className="h-10 w-full rounded-full bg-primary-500 font-bold text-white hover:bg-primary-600"
              >
                <Plus className="mr-1.5 h-4 w-4" />
                Create form
              </Button>

              {token ? (
                <div className="space-y-3 border-t border-slate-100 pt-3">
                  {/* Mobile user information */}
                  <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-700">
                      {loading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        initials
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-slate-900">
                        {userData.name}
                      </p>

                      <p className="truncate text-xs text-slate-500">
                        {userData.email || "No email available"}
                      </p>

                      <div className="mt-1 flex items-center gap-1.5 text-[11px] font-semibold text-primary-600">
                        <ShieldCheck className="h-3 w-3" />
                        {formattedPlan} plan
                      </div>
                    </div>
                  </div>

                  <Link
                    to="/profile"
                    onClick={handleNavigation}
                    className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-bold text-slate-700 transition-colors hover:bg-primary-50 hover:text-primary-600"
                  >
                    <span className="flex items-center gap-2">
                      <UserRound className="h-4 w-4 text-primary-600" />
                      View profile
                    </span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Link>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleLogout}
                    className="h-10 w-full justify-center gap-2 rounded-full border-red-200 text-xs font-bold text-red-600 shadow-none hover:border-red-500 hover:bg-red-50"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Sign out
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/login"
                    onClick={handleNavigation}
                    className="block"
                  >
                    <Button
                      type="button"
                      variant="outline"
                      className="h-10 w-full justify-center gap-1.5 rounded-full border-slate-200 text-xs font-semibold text-slate-700 shadow-none hover:border-primary-300 hover:bg-primary-50/50 hover:text-primary-600"
                    >
                      <LogIn className="h-3.5 w-3.5" />
                      Login
                    </Button>
                  </Link>

                  <Link
                    to="/register"
                    onClick={handleNavigation}
                    className="block"
                  >
                    <Button
                      type="button"
                      variant="outline"
                      className="h-10 w-full justify-center gap-1.5 rounded-full border-slate-200 text-xs font-semibold text-slate-700 shadow-none hover:border-primary-300 hover:bg-primary-50/50 hover:text-primary-600"
                    >
                      <UserPlus className="h-3.5 w-3.5" />
                      Sign up
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}