import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Building2, Zap, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

const brands = [
  { name: "Acme Corp", style: "font-semibold tracking-tight" },
  { name: "Nova Lab", style: "font-bold tracking-wider uppercase text-[11px]" },
  { name: "Pixel Studio", style: "font-black tracking-tight" },
  { name: "Orbit AI", style: "font-extrabold tracking-normal" },
  { name: "Verve Health", style: "font-semibold tracking-tighter" },
];

export default function HeroSection() {
  return (
    // Changed top padding from pt-10 sm:pt-14 to pt-24 sm:pt-28 to safely clear fixed navbar
    <section className="relative overflow-hidden bg-white pt-24 pb-12 font-sans sm:pt-28 sm:pb-16">
      {/* Background Radial Glow */}

      <div className="mx-auto max-w-4xl px-6 text-center">

        {/* Top Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-block"
        >
          <motion.div
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex items-center gap-2.5 rounded-full bg-primary-500 px-5 py-2 text-[11px] font-bold uppercase tracking-widest text-white border border-primary-400/30 shadow-[0_6px_20px_-4px_rgba(45,91,255,0.4)] cursor-pointer transition-shadow hover:shadow-[0_8px_25px_-4px_rgba(45,91,255,0.5)]"
          >
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 backdrop-blur-xs">
              <Zap className="h-3 w-3 fill-white text-white" />
            </div>
            <span>Say goodbye to boring forms</span>
          </motion.div>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl md:leading-[1.12]"
        >
          The{" "}
          <span className="text-primary-600">
            simplest way
          </span>{" "}
          to build modern forms
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mx-auto mt-4 max-w-xl text-sm font-normal leading-relaxed text-slate-600 sm:text-base"
        >
          LoyaNox works just like a document. Type your questions, add conditional logic, and publish high-converting forms in seconds.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button
            size="lg"
            className="group h-12 rounded-full bg-slate-950 hover:bg-slate-800 px-8 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-slate-950/20 transition-all duration-200 cursor-pointer active:scale-95"
          >
            Create a free form
            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Button>

          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 sm:ml-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            <span>No credit card required</span>
          </div>
        </motion.div>

        {/* Trusted By Section */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 pt-4 flex flex-col items-center"
        >
          <motion.div
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex items-center gap-2.5 rounded-full bg-primary-500 px-6 py-2 text-[10px] font-bold uppercase tracking-widest text-white border border-primary-400/30 shadow-[0_6px_20px_-4px_rgba(45,91,255,0.4)] cursor-pointer transition-all duration-200 hover:shadow-[0_8px_25px_-4px_rgba(45,91,255,0.55)]"
          >
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 backdrop-blur-xs transition-transform duration-200 group-hover:scale-110">
              <Sparkles className="h-3 w-3 fill-white text-white" />
            </div>
            <span>Integrates with your stack</span>
          </motion.div>

          <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-slate-400">
            <Building2 className="h-3.5 w-3.5 text-primary-500" />
            <span>Trusted by fast-scaling product teams</span>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {brands.map((brand, index) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.4 + index * 0.04 }}
                whileHover={{ y: -3, scale: 1.02 }}
                className="group relative flex items-center justify-center rounded-xl border border-slate-200/60 bg-white/80 px-4 py-2 shadow-2xs backdrop-blur-sm transition-all duration-200 hover:border-primary-400/50 hover:bg-white hover:shadow-md hover:shadow-primary-500/10 cursor-pointer"
              >
                <span className={`text-xs text-slate-500 transition-colors duration-200 group-hover:text-slate-900 ${brand.style}`}>
                  {brand.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}