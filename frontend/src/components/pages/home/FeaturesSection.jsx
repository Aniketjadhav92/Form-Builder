import { motion } from "framer-motion";
import {
  Sparkles,
  Palette,
  ShieldCheck,
  Globe,
  Code2,
  Zap,
  BarChart3,
  CheckCircle2,
  ArrowUpRight,
  Sliders,
} from "lucide-react";

const features = [
  {
    id: "branding",
    title: "Custom Branding & CSS",
    description:
      "Take full control over your aesthetic. Customize fonts, themes, or inject direct CSS code to match your visual identity perfectly.",
    icon: Palette,
    colSpan: "lg:col-span-2",
    badge: "Full Customization",
    visual: (
      <div className="mt-6 flex flex-wrap items-center gap-2 rounded-xl border border-primary-100/80 bg-primary-50/40 p-3.5 backdrop-blur-sm">
        <div className="flex items-center gap-2 rounded-lg border border-slate-200/60 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-xs">
          <Sliders className="h-3.5 w-3.5 text-primary-500" />
          <span>Primary: #F97316</span>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-slate-200/60 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-xs">
          <span className="font-mono text-[10px] text-primary-600">
            font-family: 'Inter'
          </span>
        </div>
        <div className="flex items-center gap-1.5 rounded-lg border border-primary-500/20 bg-primary-500/10 px-3 py-1.5 text-xs font-bold text-primary-600">
          <CheckCircle2 className="h-3.5 w-3.5" /> Live Preview
        </div>
      </div>
    ),
  },
  {
    id: "analytics",
    title: "Real-time Analytics",
    description:
      "Monitor conversion metrics, drop-off points, and response velocity live as users submit.",
    icon: BarChart3,
    colSpan: "lg:col-span-1",
    badge: "Live Telemetry",
    visual: (
      <div className="mt-6 flex items-baseline justify-between rounded-xl border border-primary-200/60 bg-primary-50 p-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Conversion Rate
          </p>
          <p className="mt-1 text-2xl font-black text-slate-900">78.4%</p>
        </div>
        <div className="flex items-center gap-1 rounded-full border border-emerald-200/60 bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-600">
          <ArrowUpRight className="h-3.5 w-3.5" /> +14.2%
        </div>
      </div>
    ),
  },
  {
    id: "domains",
    title: "Custom Domains",
    description:
      "Host forms on your custom subdomains with automatic SSL provisioning.",
    icon: Globe,
    colSpan: "lg:col-span-1",
    badge: "White Label",
    visual: (
      <div className="mt-5 flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 shadow-xs">
        <div className="flex items-center gap-2 overflow-hidden text-xs font-medium font-mono text-slate-700">
          <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
          <span className="truncate">forms.yourbrand.com</span>
        </div>
        <span className="shrink-0 rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-400">
          SSL Active
        </span>
      </div>
    ),
  },
  {
    id: "embed",
    title: "Embed Anywhere",
    description:
      "One click copy-paste snippets for Notion, Webflow, Framer, React, or standard HTML.",
    icon: Code2,
    colSpan: "lg:col-span-1",
    badge: "Universal Sync",
    visual: (
      <div className="mt-5 flex flex-wrap gap-1.5">
        {["Webflow", "Framer", "Notion", "React", "WordPress"].map((platform) => (
          <span
            key={platform}
            className="cursor-pointer rounded-lg border border-slate-200/70 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition-colors hover:border-primary-300 hover:bg-primary-50/50"
          >
            {platform}
          </span>
        ))}
      </div>
    ),
  },
  {
    id: "spam",
    title: "Bot & Spam Protection",
    description:
      "Invisible CAPTCHA & honeypot filtering to keep response pipelines noise-free.",
    icon: ShieldCheck,
    colSpan: "lg:col-span-1",
    badge: "99.9% Clean",
    visual: (
      <div className="mt-5 flex items-center gap-3 rounded-xl border border-slate-200/70 bg-slate-50 p-3">
        <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-500" />
        <span className="text-xs font-medium text-slate-600">
          Zero friction for real human users
        </span>
      </div>
    ),
  },
  {
    id: "speed",
    title: "Lightning Performance",
    description:
      "Sub-100ms globally distributed edge rendering optimized for maximum conversion.",
    icon: Zap,
    colSpan: "lg:col-span-3",
    badge: "Edge Architecture",
    visual: null,
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="relative overflow-hidden bg-slate-50/50 pt-0 pb-16 sm:pb-24 font-sans text-slate-900">
      {/* Background Lighting Glows */}

      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mx-auto max-w-3xl text-center"
        >
          {/* Pill Badge */}
          <motion.div
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="group mb-6 inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-primary-500 px-5 py-2 text-xs font-black uppercase tracking-widest text-white shadow-[0_6px_20px_-4px_rgba(45,91,255,0.35)] ring-2 ring-primary-400/30 transition-all duration-300 hover:shadow-[0_8px_25px_-4px_rgba(45,91,255,0.5)]"
          >
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 backdrop-blur-md">
              <Sparkles className="h-3 w-3 fill-white text-white" />
            </div>
            <span>Core Features</span>
          </motion.div>

          <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-4xl sm:leading-[1.15]">
            Everything you need to{" "}
            <span className="relative inline-block">
              <span className="text-primary-600">
                build better forms
              </span>
              <span className="absolute inset-x-0 bottom-1 -z-10 h-2.5 rounded-full bg-primary-500/15" />
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            Simple enough for simple surveys, powerful enough for enterprise form setups.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-7 shadow-xs backdrop-blur-xl transition-all duration-300 hover:border-primary-300 hover:shadow-2xl hover:shadow-primary-500/10 ${feat.colSpan}`}
              >
                {/* Accent Corner Glow on Hover */}

                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-2xl border border-primary-200/60 bg-primary-50 text-primary-600 shadow-xs transition-all duration-300 group-hover:border-transparent group-hover:bg-primary-500 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>

                    <span className="cursor-pointer rounded-full border border-primary-200/60 bg-primary-50/60 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-700">
                      {feat.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-bold tracking-tight text-slate-900 transition-colors group-hover:text-primary-600">
                    {feat.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {feat.description}
                  </p>
                </div>

                {/* Custom Inline Visual Snippet */}
                {feat.visual}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
