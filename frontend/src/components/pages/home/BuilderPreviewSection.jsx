import { motion } from "framer-motion";
import {
  UploadCloud,
  Palette,
  Code2,
  EyeOff,
  Building2,
  BookOpen,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const bullets = [
  {
    icon: Palette,
    title: "Custom colors & fonts",
    desc: "Match your exact visual identity effortlessly.",
  },
  {
    icon: Code2,
    title: "Inject custom CSS",
    desc: "Full styling flexibility for developers.",
  },
  {
    icon: EyeOff,
    title: "Remove LoyaNox branding",
    desc: "100% white-label experience for your clients.",
  },
  {
    icon: Building2,
    title: "Host on your own domain",
    desc: "Publish forms under custom subdomains.",
  },
  {
    icon: BookOpen,
    title: "Multi-page & progress bars",
    desc: "Keep respondents engaged across steps.",
  },
];

export default function BuilderPreviewSection() {
  return (
    /* Removed top padding completely (pt-0 sm:pt-0) and adjusted bottom padding */
    <section className="relative overflow-hidden bg-slate-950 pt-0 pb-16 sm:pt-0 sm:pb-24 font-sans text-white">
      {/* Background Radial Glow */}

      <div className="mx-auto max-w-6xl px-6">
        
        {/* CENTERED HEADER SECTION */}
        <div className="mx-auto max-w-3xl text-center mb-12 sm:mb-16 pt-0">
          {/* Centralized Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex items-center gap-2.5 rounded-full bg-primary-500 px-5 py-2 text-xs font-black uppercase tracking-widest text-white shadow-[0_6px_20px_-4px_rgba(45,91,255,0.4)] ring-2 ring-primary-400/30 transition-all duration-300 hover:shadow-[0_8px_25px_-4px_rgba(45,91,255,0.6)] cursor-pointer mb-5"
          >
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 backdrop-blur-md">
              <Sparkles className="h-3 w-3 fill-white text-white" />
            </div>
            <span>Customization</span>
          </motion.div>

          {/* Centralized Title */}
          <h2 className="text-2xl font-black tracking-tight text-white sm:text-4xl sm:leading-tight">
            Make forms{" "}
            <span className="relative inline-block">
              <span className="text-primary-400">
                uniquely yours
              </span>
              <span className="absolute inset-x-0 bottom-1 -z-0 h-2.5 rounded-full bg-primary-500/20" />
            </span>
          </h2>

          {/* Centralized Description */}
          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-400 max-w-2xl mx-auto">
            Customize every aspect of your form's appearance to match your brand identity perfectly with built-in themes and custom CSS support.
          </p>
        </div>

        {/* TWO-COLUMN CONTENT GRID */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          
          {/* LEFT COLUMN: FEATURES & BULLETS */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-3.5"
          >
            {bullets.map((b, idx) => {
              const Icon = b.icon;
              return (
                <motion.div
                  key={b.title}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.08 }}
                  whileHover={{ x: 4 }}
                  className="group relative flex items-start gap-4 rounded-2xl border border-slate-800/90 bg-slate-900/60 p-4 backdrop-blur-xl transition-all hover:border-primary-500/40 hover:bg-slate-900/90 hover:shadow-lg hover:shadow-primary-500/5 cursor-pointer"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-500/10 text-primary-400 ring-1 ring-primary-500/20 group-hover:bg-primary-500 group-hover:text-white transition-all duration-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-100 group-hover:text-primary-400 transition-colors">
                      {b.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-400 leading-relaxed">
                      {b.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* RIGHT COLUMN: FORM MOCKUP CANVAS */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative lg:col-span-7"
          >
            {/* Form Mockup Container */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="group relative z-10 overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/90 p-6 sm:p-8 backdrop-blur-2xl shadow-2xl shadow-primary-950/20 transition-all hover:border-primary-500/30"
            >
              {/* Window Controls Header */}
              <div className="mb-6 flex items-center justify-between border-b border-slate-800/80 pb-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500/80" />
                  <div className="h-3 w-3 rounded-full bg-amber-500/80" />
                  <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="rounded-full bg-slate-800/80 px-3 py-1 font-mono text-[10px] text-slate-400 border border-slate-700/50">
                  preview.yourdomain.com
                </div>
              </div>

              {/* Form Visual Skeleton */}
              <div className="space-y-4">
                {/* Header line */}
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-primary-500/20 flex items-center justify-center">
                    <CheckCircle2 className="h-4 w-4 text-primary-400" />
                  </div>
                  <div className="h-4 w-1/2 rounded-md bg-slate-800" />
                </div>

                {/* Input Fields */}
                <div className="h-10 w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3 flex items-center text-xs text-slate-500">
                  Enter your full name...
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="h-10 rounded-xl border border-slate-800 bg-slate-950/80 px-3 flex items-center text-xs text-slate-500">
                    Email address
                  </div>
                  <div className="h-10 rounded-xl border border-slate-800 bg-slate-950/80 px-3 flex items-center text-xs text-slate-500">
                    Company name
                  </div>
                </div>

                {/* Drag & Drop Upload Zone */}
                <div className="flex h-32 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-800 bg-slate-950/50 transition-all duration-300 group-hover:border-primary-500/40 group-hover:bg-primary-500/5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-500/10 text-primary-400 mb-2 group-hover:scale-110 transition-transform">
                    <UploadCloud className="h-5 w-5" />
                  </div>
                  <p className="text-xs font-bold text-slate-300">
                    Drop your custom logo here
                  </p>
                  <p className="text-[10px] text-slate-500 mt-1">
                    Supports SVG, PNG or JPEG (max 5MB)
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Floating Badge - Top Right */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              whileHover={{ rotate: 4, scale: 1.05 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.3 }}
              className="absolute -right-3 -top-4 z-20 rotate-3 whitespace-nowrap rounded-xl bg-primary-500 px-4 py-2 text-xs font-black tracking-wide text-white shadow-xl shadow-primary-500/30 border border-primary-400/40"
            >
              Custom CSS
            </motion.div>

            {/* Floating Badge - Bottom Left */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              whileHover={{ rotate: -3, scale: 1.05 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.3 }}
              className="absolute -bottom-4 -left-3 z-20 -rotate-2 whitespace-nowrap rounded-xl border border-slate-800 bg-slate-900/95 px-4 py-2 text-xs font-bold tracking-wide text-slate-200 shadow-xl backdrop-blur-md"
            >
              Multi-page forms
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}