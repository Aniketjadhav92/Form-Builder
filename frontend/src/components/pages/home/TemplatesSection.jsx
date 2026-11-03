import { motion } from "framer-motion";
import {
  Contact,
  FileText,
  GraduationCap,
  Briefcase,
  MessageSquare,
  Calendar,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Users,
  Clock,
  Send,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const templates = [
  {
    title: "Contact Form",
    icon: Contact,
    description: "Collect customer inquiries beautifully with auto-responder triggers.",
    badge: "Most Popular",
    stats: "3-min setup",
    statIcon: Clock,
  },
  {
    title: "Feedback Survey",
    icon: MessageSquare,
    description: "Understand what your users really think with multi-step rating flows.",
    badge: "High Conversion",
    stats: "98% completion",
    statIcon: CheckCircle2,
  },
  {
    title: "Job Application",
    icon: Briefcase,
    description: "Receive structured resumes, portfolio links, and candidate details.",
    badge: "HR Ready",
    stats: "File uploads",
    statIcon: Send,
  },
  {
    title: "Event Registration",
    icon: Calendar,
    description: "Manage event RSVPs, seat counts, and automated confirmation emails.",
    badge: "Automated",
    stats: "RSVP tracking",
    statIcon: Users,
  },
  {
    title: "Student Admission",
    icon: GraduationCap,
    description: "Streamline academic enrollments with document validation fields.",
    badge: "Education",
    stats: "Multi-page",
    statIcon: FileText,
  },
  {
    title: "Custom Survey",
    icon: FileText,
    description: "Build logic-branched, interactive questionnaires in seconds.",
    badge: "Flexible",
    stats: "Conditional logic",
    statIcon: Sparkles,
  },
];

export default function TemplatesSection() {
  return (
    <section className="relative overflow-hidden bg-slate-50/50 py-20 sm:py-28 font-sans text-slate-900">
      {/* Background Lighting Glows */}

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
            className="group inline-flex items-center gap-2.5 rounded-full bg-primary-500 px-5 py-2 text-xs font-black uppercase tracking-widest text-white shadow-[0_6px_20px_-4px_rgba(45,91,255,0.35)] ring-2 ring-primary-400/30 transition-all duration-300 hover:shadow-[0_8px_25px_-4px_rgba(45,91,255,0.5)] cursor-pointer mb-6"
          >
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 backdrop-blur-md cursor-pointer">
              <Sparkles className="h-3 w-3 fill-white text-white" />
            </div>
            <span>Templates</span>
          </motion.div>

          <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-4xl sm:leading-tight">
            Start faster with{" "}
            <span className="relative inline-block">
              <span className="text-primary-600">
                ready-made templates
              </span>
              <span className="absolute inset-x-0 bottom-1 -z-10 h-2.5 rounded-full bg-primary-500/15" />
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-600">
            Pick a professionally designed template and customize it in minutes.
          </p>
        </motion.div>

        {/* BENTO TEMPLATES GRID */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {templates.map((template, index) => {
            const Icon = template.icon;
            const StatIcon = template.statIcon;

            return (
              <motion.div
                key={template.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm backdrop-blur-xl transition-all duration-300 hover:border-primary-300 hover:shadow-2xl hover:shadow-primary-500/10 cursor-pointer"
              >
                {/* Subtle Accent Glow on Hover */}

                <div>
                  {/* Top Header Row */}
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 border border-primary-200/60 group-hover:bg-primary-500 group-hover:text-white group-hover:border-transparent transition-all duration-300 shadow-sm cursor-pointer">
                      <Icon className="h-5 w-5" />
                    </div>

                    <span className="rounded-full border border-primary-200/60 bg-primary-50/60 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-700 cursor-pointer">
                      {template.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-bold tracking-tight text-slate-900 group-hover:text-primary-600 transition-colors">
                    {template.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {template.description}
                  </p>

                  {/* Micro Visual Badge Strip */}
                  <div className="mt-5 flex items-center gap-1.5 rounded-xl border border-slate-100 bg-slate-50/80 px-3 py-2 text-xs text-slate-500 group-hover:border-primary-200/60 group-hover:bg-primary-50/30 transition-colors cursor-pointer">
                    <StatIcon className="h-3.5 w-3.5 text-primary-500" />
                    <span className="font-medium text-slate-600 text-[11px]">
                      {template.stats}
                    </span>
                  </div>
                </div>

                {/* Footer Link Button */}
                <div className="mt-6 pt-4 border-t border-slate-100/80">
                  <Link to="/templates" className="cursor-pointer">
                    <Button
                      variant="ghost"
                      className="group/btn inline-flex h-auto p-0 text-xs font-bold text-primary-600 hover:bg-transparent hover:text-primary-500 cursor-pointer"
                    >
                      <span>Use Template</span>
                      <ArrowRight className="ml-1.5 h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1 text-primary-600" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}