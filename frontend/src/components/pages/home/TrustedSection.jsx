import { motion } from "framer-motion";
import { Sparkles, Layers, Box, Globe, Flame, FileText, CreditCard } from "lucide-react";

const logos = [
  { name: "Notion", icon: FileText, style: "font-semibold tracking-tight" },
  { name: "Zapier", icon: Flame, style: "font-bold tracking-wider uppercase text-xs" },
  { name: "Airtable", icon: Box, style: "font-black tracking-tight" },
  { name: "Make", icon: Layers, style: "font-extrabold tracking-normal" },
  { name: "Webflow", icon: Globe, style: "font-semibold tracking-tighter" },
  { name: "HubSpot", icon: Sparkles, style: "font-bold tracking-wide" },
  { name: "Typeform", icon: FileText, style: "font-semibold tracking-normal" },
  { name: "Stripe", icon: CreditCard, style: "font-extrabold tracking-tight" },
];

export default function TrustedSection() {
  return (
    /* Removed top padding completely (pt-0 sm:pt-2) and adjusted bottom padding */
    <section className="relative overflow-hidden bg-white pt-0 pb-12 sm:pt-2 sm:pb-16 font-sans">
      {/* Background Radial Glow */}

      <div className="mx-auto max-w-5xl px-6 text-center">
        {/* Header Container */}
        <div className="relative pt-0">
          
          {/* Orange Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex items-center gap-2.5 rounded-full bg-primary-500 px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-white border border-primary-400/30 shadow-[0_6px_20px_-4px_rgba(45,91,255,0.4)] transition-all duration-200 hover:shadow-[0_8px_25px_-4px_rgba(45,91,255,0.55)] cursor-pointer"
          >
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 backdrop-blur-xs transition-transform duration-200 group-hover:scale-110">
              <Sparkles className="h-3 w-3 fill-white text-white" />
            </div>
            <span>Integrates with your stack</span>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-xs font-bold uppercase tracking-widest text-slate-400"
          >
            Trusted by fast-growing teams worldwide
          </motion.p>

          {/* Balanced Responsive Grid Layout */}
          <div className="mx-auto mt-6 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {logos.map((logo, index) => {
              const IconComponent = logo.icon;
              return (
                <motion.div
                  key={logo.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.04, duration: 0.3 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="group relative flex items-center justify-center gap-2.5 rounded-2xl border border-slate-200/80 bg-white/80 px-5 py-3.5 shadow-xs backdrop-blur-md transition-all duration-300 hover:border-primary-400/50 hover:bg-white hover:shadow-xl hover:shadow-primary-500/10 cursor-pointer"
                >
                  {/* Brand Icon Circle */}
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-500 transition-colors duration-200 group-hover:bg-primary-500 group-hover:text-white">
                    <IconComponent className="h-3.5 w-3.5" />
                  </div>

                  {/* Brand Name */}
                  <span className={`text-xs font-semibold text-slate-600 transition-colors duration-200 group-hover:text-slate-950 sm:text-sm ${logo.style}`}>
                    {logo.name}
                  </span>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}