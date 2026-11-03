import { motion } from "framer-motion";
import { FileText, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-white pt-20 sm:pt-28 pb-8 sm:pb-12">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[36px] border border-primary-200/60 bg-primary-50/80 p-10 text-center shadow-xl shadow-primary-500/5 backdrop-blur-xl md:p-20"
        >
          {/* Subtle Orange Glow Accents */}

          <div className="relative z-10 flex flex-col items-center">
            {/* Pill Badge */}
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex cursor-pointer items-center rounded-full border border-primary-400/30 bg-primary-500 px-4 py-1.5 text-xs font-bold uppercase leading-none tracking-widest text-white shadow-[0_6px_14px_-3px_rgba(45,91,255,0.35)] transition-all duration-200 select-none"
            >
              Get Started Today
            </motion.span>

            {/* Main Headline */}
            <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900 leading-[1.15] md:text-5xl">
              Build stunning forms{" "}
              <span className="text-primary-600">
                for free
              </span>
            </h2>

            <p className="mx-auto mt-4 mb-9 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Join 100,000+ creators and teams who use LoyaNox to build forms that
              convert.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                className="group h-13 cursor-pointer rounded-full bg-primary-500 px-8 text-sm font-bold text-white shadow-lg shadow-primary-500/25 transition-all duration-200 hover:scale-105 hover:shadow-xl hover:shadow-primary-500/35"
              >
                Get started for free
                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="h-13 cursor-pointer rounded-full border border-slate-200/80 bg-white/80 px-8 text-sm font-bold text-slate-800 shadow-xs backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-primary-200 hover:bg-white hover:text-primary-600"
              >
                Explore templates
              </Button>
            </div>
          </div>

          {/* Background Watermark Icon */}
          <FileText className="pointer-events-none absolute -right-8 -bottom-8 -z-0 h-64 w-64 -rotate-12 text-primary-500/5" />
        </motion.div>
      </div>
    </section>
  );
}