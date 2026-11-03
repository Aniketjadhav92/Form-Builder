import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Mail, ShieldCheck, Zap } from "lucide-react";
import {
  FaGithub,
  FaXTwitter,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa6";

const linkGroups = [
  {
    title: "Product",
    links: ["Features", "Templates", "Pricing", "Integrations"],
  },
  {
    title: "Resources",
    links: ["Documentation", "Blog", "Guides", "FAQ"],
  },
  {
    title: "Company",
    links: ["Careers", "Privacy", "Terms", "Contact"],
  },
];

const socials = [
  { icon: <FaGithub size={14} />, href: "#", label: "GitHub" },
  { icon: <FaXTwitter size={14} />, href: "#", label: "X (Twitter)" },
  { icon: <FaLinkedin size={14} />, href: "#", label: "LinkedIn" },
  { icon: <FaInstagram size={14} />, href: "#", label: "Instagram" },
];

const internalLinks = {
  Features: "/#features",
  Templates: "/templates",
  Pricing: "/pricing",
  Integrations: "/#integrations",
  Privacy: "/privacy",
  FAQ: "/#faq",
};

export default function Footer() {
  return (
    <footer className="w-full bg-slate-50/50 pt-2 font-sans text-slate-700 antialiased">
      {/* Compact Curved Light Container */}
      <div className="relative overflow-hidden rounded-tl-[36px] sm:rounded-tl-[50px] border-t border-primary-200/80 bg-white/90 shadow-[0_-8px_30px_-15px_rgba(45,91,255,0.06)] backdrop-blur-xl">
        
        {/* Soft Radial Ambient Glow */}

        <div className="relative z-10 mx-auto max-w-7xl px-6 pt-7 pb-5 lg:px-10 lg:pt-8">

          {/* Main Footer Content */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-6">

            {/* Brand Column — Filled & Optimized */}
            <div className="flex flex-col justify-between lg:col-span-4">
              <div>
                <a href="#" className="group flex w-fit items-center gap-2.5 cursor-pointer">
                  <motion.div
                    whileHover={{ scale: 1.05, rotate: 6 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary-500 shadow-xs shadow-primary-500/20 cursor-pointer"
                  >
                    <Sparkles className="h-4 w-4 text-white" />
                  </motion.div>
                  <span className="text-xl font-black tracking-tight text-slate-900 transition-colors group-hover:text-primary-600">
                    LoyaNox
                  </span>
                </a>
                <p className="mt-2.5 max-w-sm text-xs leading-relaxed text-slate-600">
                  The smart form builder for modern teams. Build, customize, and analyze high-converting interactive forms in minutes.
                </p>

                {/* Feature Callout Pill - Fills whitespace nicely */}
                <motion.a
                  href="#"
                  whileHover={{ x: 2 }}
                  className="mt-3.5 inline-flex items-center gap-2 rounded-xl border border-primary-100 bg-primary-50/60 px-3 py-1.5 text-[11px] font-semibold text-primary-700 transition-all hover:bg-primary-100/80 hover:border-primary-200 cursor-pointer"
                >
                  <span className="flex h-2 w-2 rounded-full bg-primary-500 animate-pulse" />
                  <span>What's new: LoyaNox AI Form Builder 2.0</span>
                  <ArrowRight className="h-3 w-3 text-primary-500" />
                </motion.a>
              </div>

              {/* Trust Badges - Lower Anchor */}
              <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-3 text-[11px] font-medium text-slate-500">
                <span className="flex items-center gap-1">
                  <Zap className="h-3 w-3 text-amber-500" />
                  10M+ Form Submissions
                </span>
                <span className="text-slate-300">•</span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3 text-emerald-500" />
                  SOC2 Certified
                </span>
              </div>
            </div>

            {/* Links Columns */}
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:col-span-5">
              {linkGroups.map((group) => (
                <div key={group.title}>
                  <h4 className="text-xs font-bold tracking-wide text-slate-900 uppercase">
                    {group.title}
                  </h4>
                  <div className="mt-1 h-0.5 w-5 rounded-full bg-primary-500" />

                  <ul className="mt-2.5 space-y-1.5">
                    {group.links.map((item) => (
                      <li key={item}>
                        <a
                          href={internalLinks[item] || "#"}
                          className="text-xs text-slate-600 font-medium transition-colors hover:text-primary-600 cursor-pointer"
                        >
                          {item}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Newsletter Column */}
            <div className="lg:col-span-3">
              <h4 className="text-xs font-bold tracking-wide text-slate-900 uppercase">
                Newsletter
              </h4>
              <div className="mt-1 h-0.5 w-5 rounded-full bg-primary-500" />

              <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
                Subscribe to get product updates and conversion tips directly to your inbox.
              </p>

              {/* Light Minimal Input */}
              <form
                onSubmit={(e) => e.preventDefault()}
                className="mt-3 flex items-center border-b border-slate-300 pb-1.5 focus-within:border-primary-500 transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-slate-400 shrink-0 mr-2" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-transparent text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="p-1 text-slate-500 hover:text-primary-600 transition-colors cursor-pointer"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>

              {/* Social Icons */}
              <div className="mt-4 flex items-center gap-2">
                {socials.map((s) => (
                  <Social key={s.label} {...s} />
                ))}
              </div>
            </div>

          </div>

          {/* Bottom Bar Separator */}
          <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-slate-200/80 pt-4 text-center sm:flex-row sm:text-left">
            <span className="font-mono text-[11px] font-medium text-slate-500">
              © {new Date().getFullYear()} LoyaNox — All Rights Reserved
            </span>

            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              All systems operational
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}

function Social({ icon, href, label }) {
  return (
    <motion.a
      href={href}
      aria-label={label}
      whileHover={{ y: -2, scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-600 border border-slate-200/80 transition-colors hover:bg-primary-500 hover:text-white hover:border-primary-500 cursor-pointer"
    >
      {icon}
    </motion.a>
  );
}
