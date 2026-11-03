"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Sparkles,
  Search,
  ArrowRight,
  LayoutGrid,
  Layers,
  FileText,
  X,
  Eye,
  CheckCircle2,
  Zap,
  SlidersHorizontal,
  Compass,
  PlusCircle,
  Flame,
  ListChecks,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";

const CATEGORIES = [
  "All",
  "Feedback",
  "Registration",
  "Lead Generation",
  "Surveys",
  "Applications",
];

const FALLBACK_TEMPLATES = [
  {
    id: "customer-feedback",
    title: "Customer Feedback Form",
    category: "Feedback",
    description:
      "Gather valuable insights and satisfaction ratings from your clients with structured questions.",
    questionsCount: 6,
    usesCount: "12.4k",
    popular: true,
    color: "bg-primary-500/10",
    sampleFields: [
      "How satisfied are you with our service?",
      "What feature do you use most frequently?",
      "Any additional comments or suggestions?",
    ],
  },
  {
    id: "event-registration",
    title: "Event Registration & RSVP",
    category: "Registration",
    description:
      "Collect attendee details, dietary preferences, and session selections for upcoming events.",
    questionsCount: 8,
    usesCount: "18.9k",
    popular: true,
    color: "bg-primary-500/10",
    sampleFields: [
      "Full Name & Work Email",
      "Dietary Requirements & Accessibility Needs",
      "Select Workshops to Attend",
    ],
  },
  {
    id: "lead-capture",
    title: "Lead Capture & Qualification",
    category: "Lead Generation",
    description:
      "Convert website visitors into qualified sales leads with tailored conditional logic.",
    questionsCount: 5,
    usesCount: "24.1k",
    popular: false,
    color: "bg-primary-500/10",
    sampleFields: [
      "Company Size & Industry",
      "Estimated Monthly Budget",
      "Primary Goal / Pain Point",
    ],
  },
  {
    id: "job-application",
    title: "Job Application Form",
    category: "Applications",
    description:
      "Streamline candidate hiring with resume uploads, portfolio links, and screening questions.",
    questionsCount: 10,
    usesCount: "9.3k",
    popular: false,
    color: "bg-primary-500/10",
    sampleFields: [
      "Resume / CV Upload",
      "Portfolio or GitHub URL",
      "Years of Relevant Experience",
    ],
  },
  {
    id: "product-survey",
    title: "Product Satisfaction Survey",
    category: "Surveys",
    description:
      "Measure Net Promoter Score (NPS) and discover features your users want most.",
    questionsCount: 7,
    usesCount: "15.7k",
    popular: false,
    color: "bg-primary-500/10",
    sampleFields: [
      "NPS Rating (1-10)",
      "Which competitor were you using before?",
      "Feature Request Wishlist",
    ],
  },
  {
    id: "newsletter-signup",
    title: "Newsletter Subscription",
    category: "Lead Generation",
    description:
      "Simple, high-converting form to capture subscriber emails and audience interest tags.",
    questionsCount: 3,
    usesCount: "31.2k",
    popular: false,
    color: "bg-primary-500/10",
    sampleFields: [
      "Email Address",
      "Content Topics of Interest",
      "Email Frequency Preference",
    ],
  },
];

export default function TemplatesPage() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [templates, setTemplates] = useState(FALLBACK_TEMPLATES);
  useEffect(() => {
    api.listTemplates().then(({ templates: remoteTemplates = [] }) => {
      if (!remoteTemplates.length) return;
      setTemplates(remoteTemplates.map((template) => ({
        ...template,
        id: template.slug || template._id,
        questionsCount: template.blocks?.length || 0,
        usesCount: Number(template.downloads || 0).toLocaleString(),
        popular: false,
        color: "bg-primary-500/10",
        sampleFields: (template.blocks || []).slice(0, 3).map((block) => block.label || block.type)
      })));
    }).catch(() => {});
  }, []);
  const [searchQuery, setSearchQuery] = useState("");
  const [previewTemplate, setPreviewTemplate] = useState(null);

  // Simulator State
  const [simEmail, setSimEmail] = useState("alex@company.com");
  const [selectedTeamSize, setSelectedTeamSize] = useState("10-50");
  const [logicTested, setLogicTested] = useState(false);

  // Filter templates securely avoiding type mismatch or iteration errors
  const filteredTemplates = useMemo(() => {
    const query = String(searchQuery || "").toLowerCase().trim();
    
    return templates.filter((template) => {
      const matchesCategory =
        selectedCategory === "All" || template.category === selectedCategory;
      
      const titleStr = String(template.title || "");
      const descStr = String(template.description || "");

      const matchesSearch =
        !query ||
        titleStr.toLowerCase().includes(query) ||
        descStr.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery, templates]); // Correct array format for hook dependencies

  const handleTestLogic = () => {
    setLogicTested(true);
    setTimeout(() => setLogicTested(false), 2500);
  };
  const handleUseTemplate = (template) => {
    const selectedTemplate = {
      ...template,
      blocks: (template.blocks || (template.sampleFields || []).map((label) => ({
        type: /email/i.test(label) ? "email" : "text",
        label
      }))).map((block, index) => ({
        ...block,
        id: block.id || `${Date.now()}-${index}`,
        value: ""
      }))
    };
    if (!localStorage.getItem("token")) {
      localStorage.setItem("pendingTemplate", JSON.stringify(selectedTemplate));
      navigate("/login");
      return;
    }
    navigate("/create-form", { state: { template: selectedTemplate } });
  };

  return (
    <div className="templates-page relative min-h-screen bg-slate-50 pt-20 pb-8 font-sans antialiased selection:bg-primary-500 selection:text-white">
      <style>{`
        .templates-page h1 { font-size: clamp(2.25rem, 4.2vw, 3.2rem) !important; line-height: 1.12; }
        .templates-page h2 { font-size: clamp(1.75rem, 3vw, 2.25rem) !important; line-height: 1.18; }
        .templates-page [class~="text-xl"] { font-size: 1.125rem !important; }
        .templates-page [class~="text-base"] { font-size: 0.9375rem !important; }
      `}</style>
      {/* Background Decorators */}

      <main className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* HERO BANNER */}
        <section className="relative overflow-hidden rounded-3xl border border-primary-200/60 bg-primary-50/30 p-10 shadow-2xl shadow-primary-500/5 lg:p-16">

          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50/90 px-4 py-1.5 shadow-sm backdrop-blur-sm"
              >
                <Sparkles className="h-4 w-4 text-primary-600" />
                <span className="text-xs font-bold text-primary-950">
                  Template Library
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mt-7 text-4xl font-black tracking-tight text-slate-900 sm:text-6xl sm:leading-[1.12]"
              >
                Launch forms in seconds with{" "}
                <span className="text-primary-600">
                  proven templates.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-6 max-w-xl text-base leading-relaxed text-slate-600"
              >
                Eliminate blank page anxiety. Pick from customizable,
                high-converting templates equipped with conditional logic, brand
                matching, and fast integrations.
              </motion.p>

              {/* Stats Bar */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="mt-10 flex flex-wrap items-center gap-8 border-t border-primary-200/50 pt-8 text-xs font-bold text-slate-600"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-primary-500/10 text-primary-600">
                    <Compass className="h-4 w-4" />
                  </div>
                  <span>50+ Templates</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-primary-500/10 text-primary-600">
                    <Zap className="h-4 w-4" />
                  </div>
                  <span>Zero-Code Setup</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-primary-500/10 text-primary-600">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <span>100% Mobile Responsive</span>
                </div>
              </motion.div>
            </div>

            {/* Live Preview Simulator */}
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="relative rounded-3xl border border-primary-200/70 bg-white/95 p-7 shadow-2xl backdrop-blur-md"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-primary-500" />
                    <div className="h-3 w-3 rounded-full bg-amber-400" />
                    <div className="h-3 w-3 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-[10px] font-extrabold tracking-widest text-slate-400 uppercase">
                    Live Preview Simulator
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="rounded-2xl border border-slate-200/70 bg-slate-50/80 p-4">
                    <label htmlFor="sim-email" className="text-xs font-bold text-slate-700">
                      Work Email Address *
                    </label>
                    <div className="mt-2 flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-800 shadow-sm focus-within:border-primary-500 focus-within:ring-1 focus-within:ring-primary-500/20">
                      <input
                        id="sim-email"
                        type="email"
                        value={simEmail}
                        onChange={(e) => setSimEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="w-full border-none bg-transparent outline-none focus:ring-0"
                      />
                      {simEmail.includes("@") && simEmail.includes(".") && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                      )}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200/70 bg-slate-50/80 p-4">
                    <span className="text-xs font-bold text-slate-700">
                      Team Size
                    </span>
                    <div className="mt-2.5 flex gap-2">
                      {["10-50", "50-200", "200+"].map((size) => {
                        const isSelected = selectedTeamSize === size;
                        return (
                          <button
                            key={size}
                            type="button"
                            onClick={() => setSelectedTeamSize(size)}
                            className={`cursor-pointer rounded-lg px-3 py-1.5 text-[11px] font-bold shadow-sm transition-colors ${
                              isSelected
                                ? "bg-primary-600 text-white"
                                : "border border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between pt-2">
                  <span className="text-xs font-medium text-slate-400">
                    {logicTested ? (
                      <span className="font-semibold text-emerald-600">Logic validated!</span>
                    ) : (
                      "Auto-save enabled"
                    )}
                  </span>
                  <Button
                    onClick={handleTestLogic}
                    className="cursor-pointer h-9 rounded-xl bg-primary-600 px-5 text-xs font-bold text-white shadow-md hover:bg-primary-700 transition-all active:scale-95"
                  >
                    {logicTested ? "Passed!" : "Test Logic"}
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FILTER BAR */}
        <section className="relative z-10 mt-12 rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-xl shadow-slate-900/5 backdrop-blur-xl">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Input */}
            <div className="relative max-w-lg flex-1">
              <label htmlFor="template-search" className="sr-only">
                Search templates
              </label>
              <Search className="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="template-search"
                type="text"
                placeholder="Search templates by keyword or form type..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/80 py-3 pr-10 pl-11 text-xs text-slate-800 transition-all placeholder:text-slate-400 focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="cursor-pointer absolute top-1/2 right-3.5 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  aria-label="Clear search query"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Filter Category Chips */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-none lg:pb-0">
              <SlidersHorizontal className="mr-1 hidden h-4 w-4 shrink-0 text-slate-400 sm:block" />
              {CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    type="button"
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-extrabold transition-all ${
                      isSelected
                        ? "bg-slate-900 text-white shadow-md shadow-slate-900/20"
                        : "border border-slate-200/80 bg-slate-100/70 text-slate-600 hover:border-primary-300 hover:bg-primary-50/50 hover:text-primary-600"
                    }`}
                  >
                    {isSelected && (
                      <span className="h-1.5 w-1.5 rounded-full bg-primary-500" />
                    )}
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Results Summary Bar */}
          <div className="mt-3.5 flex items-center justify-between border-t border-slate-100 px-1 pt-3 text-xs font-semibold text-slate-500">
            <span>
              Showing <strong className="text-slate-900">{filteredTemplates.length}</strong> templates
            </span>
            {(selectedCategory !== "All" || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="cursor-pointer font-bold text-primary-600 hover:underline"
              >
                Clear active filters
              </button>
            )}
          </div>
        </section>

        {/* TEMPLATES GRID */}
        <section className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredTemplates.map((template, idx) => (
              <motion.div
                key={template.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: 0.04 * idx, duration: 0.25 }}
                whileHover={{ y: -5 }}
                  className={`template-card group relative flex min-h-[380px] flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-sm transition-all duration-300 hover:border-primary-300 hover:shadow-xl hover:shadow-primary-500/5`}
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-200 bg-primary-50/80 px-3.5 py-1 text-xs font-bold text-primary-700 shadow-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary-500" />
                      {template.category}
                    </span>

                    {template.popular && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-primary-500/30 bg-primary-500/10 px-2.5 py-1 text-[10px] font-black tracking-wider text-primary-600 uppercase">
                        <Flame className="h-3 w-3 fill-primary-500 text-primary-500" />
                        Popular
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-black text-slate-900 transition-colors group-hover:text-primary-600">
                    {template.title}
                  </h3>

                  <p className="text-xs leading-relaxed text-slate-500">
                    {template.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-medium text-slate-500">
                    <div className="flex items-center gap-1.5 rounded-xl border border-slate-200/60 bg-white/90 px-3 py-1.5 shadow-sm">
                      <FileText className="h-3.5 w-3.5 text-primary-500" />
                      {template.questionsCount} questions
                    </div>
                    <div className="flex items-center gap-1.5 rounded-xl border border-slate-200/60 bg-white/90 px-3 py-1.5 shadow-sm">
                      <Layers className="h-3.5 w-3.5 text-primary-500" />
                      {template.usesCount} uses
                    </div>
                  </div>

                  {/* PREVIEW FIELDS SECTION */}
                  <div className="mt-4 rounded-2xl border border-slate-200/60 bg-white/70 p-3.5 backdrop-blur-xs">
                    <div className="flex items-center gap-1.5 pb-2 text-[10px] font-extrabold tracking-wider text-slate-400 uppercase">
                      <ListChecks className="h-3.5 w-3.5 text-primary-500" />
                      <span>Sample Fields Included</span>
                    </div>
                    <ul className="space-y-1.5">
                      {Array.isArray(template.sampleFields) &&
                        template.sampleFields.slice(0, 2).map((field, i) => (
                          <li
                            key={i}
                            className="flex items-center gap-2 text-[11px] font-semibold text-slate-600"
                          >
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary-400" />
                            <span className="truncate">{field}</span>
                          </li>
                        ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-slate-200/60 pt-4">
                  <Button
                    onClick={() => setPreviewTemplate(template)}
                    variant="outline"
                    className="cursor-pointer h-10 w-11 shrink-0 border-slate-200 bg-white p-0 text-slate-600 hover:border-primary-200 hover:bg-primary-50/50 hover:text-primary-600"
                    title="Quick Preview"
                    aria-label={`Preview ${template.title}`}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button onClick={() => handleUseTemplate(template)} className="cursor-pointer group/btn h-10 flex-1 gap-2 rounded-xl bg-primary-600 text-xs font-extrabold text-white shadow-md transition-all hover:scale-[1.01] active:scale-95">
                    Use template
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </section>

        {/* Empty State */}
        {filteredTemplates.length === 0 && (
          <div className="mt-12 rounded-3xl border border-dashed border-slate-300 bg-white p-16 text-center shadow-sm">
            <LayoutGrid className="mx-auto h-12 w-12 text-slate-300" />
            <h3 className="mt-4 text-base font-bold text-slate-800">
              No matching templates found
            </h3>
            <p className="mx-auto mt-1 max-w-sm text-xs text-slate-500">
              We couldn't find any templates matching your query. Try resetting filters or search terms.
            </p>
            <Button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              variant="outline"
              className="cursor-pointer mt-6 h-10 rounded-xl border-slate-300 px-6 text-xs font-bold text-slate-700 hover:border-primary-300 hover:text-primary-600"
            >
              Reset Filters
            </Button>
          </div>
        )}

        {/* REQUEST A TEMPLATE CTA */}
        <section className="mt-12 overflow-hidden rounded-3xl border border-primary-200 bg-primary-600 p-10 text-white shadow-2xl md:p-14">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-xs font-black tracking-wider text-white uppercase backdrop-blur-md">
                <PlusCircle className="h-4 w-4" /> Need a custom blueprint?
              </span>
              <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
                Can't find the template you need?
              </h2>
              <p className="mt-2 max-w-xl text-xs text-primary-100 sm:text-sm">
                Request a specific industry template or let our design team craft custom logic fields for your organization.
              </p>
            </div>
            <Button className="cursor-pointer h-12 shrink-0 rounded-xl bg-white px-8 text-xs font-black text-primary-600 shadow-xl transition-all hover:bg-primary-50 active:scale-95">
              Request Template
            </Button>
          </div>
        </section>
      </main>

      {/* QUICK PREVIEW MODAL */}
      <AnimatePresence>
        {previewTemplate && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreviewTemplate(null)}
              className="cursor-pointer absolute inset-0 bg-slate-950/60 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative z-10 w-full max-w-xl rounded-3xl border border-primary-200/80 bg-white p-8 shadow-2xl md:p-10"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
            >
              <button
                type="button"
                onClick={() => setPreviewTemplate(null)}
                className="cursor-pointer absolute top-6 right-6 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-primary-200 bg-primary-100 px-3.5 py-1 text-xs font-bold text-primary-700">
                  {previewTemplate.category}
                </span>

                {previewTemplate.popular && (
                  <div className="inline-flex items-center gap-2 rounded-full bg-primary-600 py-1 pr-3.5 pl-2 text-white shadow-sm">
                    <div className="flex h-4 w-4 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                      <Zap className="h-2.5 w-2.5 fill-white text-white" />
                    </div>
                    <span className="text-[10px] font-black tracking-wider uppercase">
                      Popular Blueprint
                    </span>
                  </div>
                )}
              </div>

              <h3 id="modal-title" className="mt-4 text-2xl font-black text-slate-900">
                {previewTemplate.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-500">
                {previewTemplate.description}
              </p>

              <div className="mt-7 rounded-2xl border border-slate-200/70 bg-slate-50 p-5">
                <div className="flex items-center justify-between border-b border-slate-200/50 pb-3">
                  <span className="text-[10px] font-extrabold tracking-wider text-slate-400 uppercase">
                    Included Questions ({previewTemplate.questionsCount} Total)
                  </span>
                  <span className="text-[10px] font-bold text-primary-600">
                    Pre-configured logic
                  </span>
                </div>
                <ul className="mt-3.5 space-y-2.5">
                  {Array.isArray(previewTemplate.sampleFields) &&
                    previewTemplate.sampleFields.map((field, i) => (
                      <li
                        key={`${previewTemplate.id}-field-${i}`}
                        className="flex items-center gap-3 rounded-xl border border-slate-200/60 bg-white p-3.5 text-xs font-medium text-slate-700 shadow-sm"
                      >
                        <div className="h-2 w-2 shrink-0 rounded-full bg-primary-500" />
                        {field}
                      </li>
                    ))}
                </ul>
              </div>

              <div className="mt-8 flex items-center justify-end gap-3 pt-2">
                <Button
                  onClick={() => setPreviewTemplate(null)}
                  variant="outline"
                  className="cursor-pointer h-11 rounded-xl border-slate-200 px-6 text-xs font-bold text-slate-600 hover:bg-slate-50"
                >
                  Close
                </Button>
                <Button onClick={() => handleUseTemplate(previewTemplate)} className="cursor-pointer h-11 gap-2 rounded-xl bg-primary-600 px-7 text-xs font-black text-white shadow-md transition-all hover:scale-[1.02] active:scale-95">
                  Use this template
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
