import { motion } from "framer-motion";
import {
  Sparkles,
  Layers,
  Box,
  Globe,
  Flame,
  FileText,
  CreditCard,
  ArrowRight,
  Database,
  Webhook,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const integrations = [
  {
    title: "Notion",
    icon: FileText,
    description: "Sync responses directly to your Notion databases in real time.",
    type: "Native Sync",
  },
  {
    title: "Zapier",
    icon: Flame,
    description: "Connect your forms to 5,000+ apps with automated workflows.",
    type: "Automation",
  },
  {
    title: "Airtable",
    icon: Box,
    description: "Send form submissions straight into custom Airtable bases.",
    type: "Database",
  },
  {
    title: "Make",
    icon: Layers,
    description: "Design complex multi-step automation sequences visually.",
    type: "Workflow",
  },
  {
    title: "Webflow",
    icon: Globe,
    description: "Embed high-converting forms seamlessly into Webflow sites.",
    type: "Embed",
  },
  {
    title: "Google Sheets",
    icon: Database,
    description: "Instantly append form entries as new rows in spreadsheets.",
    type: "Spreadsheet",
  },
  {
    title: "Stripe",
    icon: CreditCard,
    description: "Collect payments, subscriptions, and donations securely.",
    type: "Payments",
  },
  {
    title: "Webhooks",
    icon: Webhook,
    description: "Send custom HTTP POST payloads anywhere when forms submit.",
    type: "Developer",
  },
];

export default function IntegrationsSection() {
  return (
    <section id="integrations" className="relative overflow-hidden bg-slate-50/50 pt-6 pb-16 sm:pt-10 sm:pb-24 font-sans text-slate-900">
      {/* Light Radial Background Glow */}

      <div className="mx-auto max-w-6xl px-6">
        
        {/* CENTERED HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mx-auto max-w-2xl text-center"
        >
          {/* Signature Pill Badge */}
          <motion.div
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex items-center gap-2.5 rounded-full bg-primary-500 px-5 py-2 text-xs font-black uppercase tracking-widest text-white shadow-[0_6px_20px_-4px_rgba(45,91,255,0.35)] ring-2 ring-primary-400/30 transition-all duration-300 hover:shadow-[0_8px_25px_-4px_rgba(45,91,255,0.5)] cursor-pointer mb-5"
          >
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 backdrop-blur-md cursor-pointer">
              <Sparkles className="h-3 w-3 fill-white text-white" />
            </div>
            <span>Integrations</span>
          </motion.div>

          <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-4xl sm:leading-tight">
            Connect forms to{" "}
            <span className="relative inline-block">
              <span className="text-primary-600">
                your favorite tools
              </span>
              <span className="absolute inset-x-0 bottom-1 -z-10 h-2.5 rounded-full bg-primary-500/15" />
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-600">
            Streamline your workflow by sending data instantly to the apps you use every day.
          </p>
        </motion.div>

        {/* INTEGRATIONS BENTO CARDS GRID */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {integrations.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04, duration: 0.3 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm backdrop-blur-xl transition-all duration-300 hover:border-primary-300 hover:shadow-2xl hover:shadow-primary-500/10 cursor-pointer"
              >
                {/* Subtle Radial Glow on Hover */}

                <div>
                  {/* Icon Node & Live Badge Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 border border-primary-200/60 group-hover:bg-primary-500 group-hover:text-white group-hover:border-transparent transition-all duration-300 shadow-sm cursor-pointer">
                      <Icon className="h-5 w-5" />
                    </div>

                    <span className="inline-flex items-center gap-1 rounded-full border border-slate-200/60 bg-slate-100/80 px-2.5 py-0.5 text-[10px] font-bold text-slate-500 group-hover:border-primary-200/80 group-hover:bg-primary-50/80 group-hover:text-primary-700 transition-colors cursor-pointer">
                      <Zap className="h-2.5 w-2.5 text-primary-500" />
                      {item.type}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-bold tracking-tight text-slate-900 group-hover:text-primary-600 transition-colors">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Footer Action Bar */}
                <div className="mt-5 pt-3 border-t border-slate-100/80">
                  <Button
                    variant="ghost"
                    className="group/btn inline-flex h-auto p-0 text-xs font-bold text-primary-600 hover:bg-transparent hover:text-primary-500 cursor-pointer"
                  >
                    <span>Configure Integration</span>
                    <ArrowRight className="ml-1.5 h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1 text-primary-600" />
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
