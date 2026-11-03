import { motion } from "framer-motion";
import {
  Check,
  Sparkles,
  GitBranch,
  Calculator,
  MessageSquareCode,
  Link2,
} from "lucide-react";

const points = [
  {
    title: "Conditional logic",
    text: "Show or hide fields based on previous answers.",
  },
  {
    title: "Calculator",
    text: "Calculate scores, prices, or perform complex math.",
  },
  {
    title: "Answer piping",
    text: "Recall user answers in later questions or headings.",
  },
];

export default function SmartFeaturesSection() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-24 font-sans text-white">
      {/* Background Radial Glow */}

      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-3xl border border-slate-800/90 bg-slate-900/70 p-8 sm:p-12 backdrop-blur-2xl shadow-2xl shadow-primary-950/20">
          <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Badge */}
              <div className="group inline-flex items-center gap-2.5 rounded-full bg-primary-500 px-5 py-2 text-xs font-black uppercase tracking-widest text-white shadow-[0_6px_20px_-4px_rgba(45,91,255,0.4)] ring-2 ring-primary-400/30 mb-6 cursor-pointer">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 backdrop-blur-md">
                  <Sparkles className="h-3 w-3 fill-white text-white" />
                </div>
                <span>Advanced Logic</span>
              </div>

              <h2 className="text-2xl font-black tracking-tight text-white sm:text-4xl sm:leading-tight">
                Craft intelligent{" "}
                <span className="relative inline-block">
                  <span className="text-primary-400">
                    forms
                  </span>
                  <span className="absolute inset-x-0 bottom-1 -z-0 h-2.5 rounded-full bg-primary-500/20" />
                </span>
              </h2>

              <p className="mt-4 max-w-lg text-sm sm:text-[15px] leading-relaxed text-slate-400">
                Take control of your form's behavior with advanced logic,
                calculations, and personalized respondent journeys.
              </p>

              <div className="mt-8 space-y-6">
                {points.map((p, i) => (
                  <motion.div 
                    key={p.title} 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.1 }}
                    className="flex gap-3.5 group cursor-pointer"
                  >
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-500 text-white shadow-md shadow-primary-500/20 group-hover:scale-110 transition-transform duration-200">
                      <Check className="h-3.5 w-3.5 stroke-[3]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-100 group-hover:text-primary-400 transition-colors">
                        {p.title}
                      </h4>
                      <p className="mt-0.5 text-xs text-slate-400 leading-relaxed">
                        {p.text}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Column (Enhanced Interactive Cards Grid) */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {/* Left Stack */}
              <div className="space-y-4">
                
                {/* Card 1: Hidden fields */}
                <motion.div
                  whileHover={{ y: -4, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="group relative overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-950/80 p-5 shadow-lg backdrop-blur-md transition-all hover:border-primary-500/40 hover:shadow-primary-500/10 cursor-pointer"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-200 mb-3">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-500/10 text-primary-400 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                      <Link2 className="h-4 w-4" />
                    </div>
                    <span>Hidden fields</span>
                  </div>
                  <div className="rounded-xl border border-slate-800/80 bg-slate-900/90 p-3 font-mono text-[11px] text-slate-400 shadow-inner">
                    loyanox.app/r/3qDpEY?
                    <span className="text-primary-400 font-bold bg-primary-500/10 px-1 py-0.5 rounded">
                      name=Lucy
                    </span>
                  </div>
                </motion.div>

                {/* Card 2: Dynamic Pricing Calculator */}
                <motion.div
                  whileHover={{ y: -4, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="group relative flex h-48 flex-col items-center justify-center rounded-2xl border border-primary-500/30 bg-slate-950 p-6 text-center shadow-lg shadow-primary-500/5 hover:border-primary-500/60 transition-all cursor-pointer"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-500/10 text-primary-400 mb-2 group-hover:scale-110 transition-transform shadow-xs">
                    <Calculator className="h-4 w-4" />
                  </div>
                  <span className="text-3xl font-black text-white tracking-tight">
                    $420
                  </span>
                  <span className="mt-1 text-[10px] font-extrabold uppercase tracking-widest text-primary-400">
                    Dynamic Price Result
                  </span>
                </motion.div>
              </div>

              {/* Right Stack */}
              <div className="space-y-4 pt-0 sm:pt-6">
                
                {/* Card 3: Conditional Branch */}
                <motion.div
                  whileHover={{ y: -4, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="group relative overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-950/80 p-5 shadow-lg backdrop-blur-md transition-all hover:border-primary-500/40 hover:shadow-primary-500/10 cursor-pointer"
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400 group-hover:bg-amber-500 group-hover:text-white transition-colors mb-3">
                    <GitBranch className="h-4 w-4" />
                  </div>
                  <p className="text-xs font-medium text-slate-300 leading-relaxed">
                    If answer is <span className="font-bold text-white">'Yes'</span>, redirect to{" "}
                    <span className="text-primary-400 font-semibold underline decoration-primary-500/40 underline-offset-2">
                      page 3
                    </span>
                  </p>
                </motion.div>

                {/* Card 4: Answer Piping */}
                <motion.div
                  whileHover={{ y: -4, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="group relative flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-slate-950/80 p-5 shadow-lg backdrop-blur-md transition-all hover:border-primary-500/40 hover:shadow-primary-500/10 cursor-pointer"
                >
                  <div>
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400 group-hover:bg-amber-500 group-hover:text-white transition-colors mb-2">
                      <MessageSquareCode className="h-4 w-4" />
                    </div>
                    <p className="text-xs italic text-slate-200 mt-2 leading-relaxed">
                      "Hi{" "}
                      <span className="not-italic font-bold text-primary-400 bg-primary-500/10 px-1.5 py-0.5 rounded">
                        Lucy
                      </span>
                      , thanks for reaching out!"
                    </p>
                  </div>
                  <span className="mt-4 text-[10px] font-extrabold uppercase tracking-widest text-primary-400">
                    Answer Piping Active
                  </span>
                </motion.div>

              </div>
            </motion.div>
          </div>

          {/* Decorative Ambient Background Blur */}
        </div>
      </div>
    </section>
  );
}