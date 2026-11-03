import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  Zap,
  HelpCircle,
  ShieldCheck,
  ChevronDown,
  Users,
  Lock,
  Globe2,
  Star,
  Activity,
  CreditCard,
  Layers,
  X,
  Shield,
  Info,
  Sparkles,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(true);
  const [openFaq, setOpenFaq] = useState(null);
  const [collapsedCategories, setCollapsedCategories] = useState({});

  const toggleCategory = (category) => {
    setCollapsedCategories((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // 3 Pricing Plans
  const fallbackPlans = [
    {
      name: "Free",
      description: "For individuals & casual creators starting out.",
      priceMonthly: 0,
      priceAnnual: 0,
      popular: false,
      features: [
        "Unlimited forms & responses",
        "Basic field types & customization",
        "Standard webhooks & integrations",
        "Export to CSV & Excel",
        "Community support",
      ],
      buttonText: "Get Started Free",
      buttonVariant: "outline",
    },
    {
      name: "Pro",
      description: "For professionals needing advanced features & branding.",
      priceMonthly: 3499,
      priceAnnual: 2799,
      popular: true,
      badgeText: "MOST POPULAR",
      features: [
        "Everything in Free, plus:",
        "Remove form branding",
        "Custom domains & metadata",
        "File uploads up to 1GB",
        "Advanced conditional logic",
        "Priority email support",
      ],
      buttonText: "Start 14-Day Free Trial",
      buttonVariant: "primary",
    },
    {
      name: "Team",
      description: "For growing teams collaborating on high-volume forms.",
      priceMonthly: 8999,
      priceAnnual: 7499,
      popular: false,
      features: [
        "Everything in Pro, plus:",
        "Unlimited team workspaces",
        "Granular access control & roles",
        "SSO & SAML authentication",
        "Dedicated account manager",
        "99.9% uptime SLA",
      ],
      buttonText: "Contact Sales",
      buttonVariant: "outline",
    },
  ];

  const [plans, setPlans] = useState(fallbackPlans);
  useEffect(() => {
    api.listPlans().then(({ plans: remotePlans = [] }) => {
      if (!remotePlans.length) return;
      setPlans(remotePlans.map((plan) => ({
        name: plan.name,
        description: plan.tagline || "Flexible tools for your workflow.",
        priceMonthly: plan.priceMonthly || 0,
        priceAnnual: plan.priceAnnual || 0,
        popular: Boolean(plan.isPopular),
        badgeText: plan.isPopular ? "MOST POPULAR" : undefined,
        features: (plan.features || []).map((feature) => typeof feature === "string" ? feature : feature.text).filter(Boolean),
        buttonText: plan.key === "free" ? "Get Started Free" : "Choose Plan",
        buttonVariant: plan.isPopular ? "primary" : "outline"
      })));
    }).catch(() => {});
  }, []);

  const comparisonFeatures = [
    {
      category: "Core Features",
      icon: Layers,
      items: [
        {
          name: "Unlimited Forms & Responses",
          tooltip: "No caps on form creation or submission collection.",
          free: true,
          pro: true,
          team: true,
        },
        {
          name: "Custom CSS & Branding",
          tooltip: "Remove default badges and apply your visual theme.",
          free: false,
          pro: true,
          team: true,
        },
        {
          name: "Custom Domains",
          tooltip: "Host forms directly under your brand's domain.",
          free: "—",
          pro: "Up to 3",
          team: "Unlimited",
        },
        {
          name: "File Upload Size",
          tooltip: "Maximum allowed size per uploaded file.",
          free: "25 MB",
          pro: "1 GB",
          team: "10 GB",
        },
      ],
    },
    {
      category: "Logic & Automation",
      icon: Zap,
      items: [
        {
          name: "Conditional Logic",
          tooltip: "Show/hide questions dynamically based on answers.",
          free: "Basic",
          pro: "Advanced",
          team: "Advanced + Branching",
        },
        {
          name: "Webhooks & API Access",
          tooltip: "Connect submission data to custom software.",
          free: true,
          pro: true,
          team: true,
        },
        {
          name: "Native CRM Integrations",
          tooltip: "Direct sync with HubSpot, Salesforce, Notion & more.",
          free: false,
          pro: true,
          team: true,
        },
      ],
    },
    {
      category: "Security & Governance",
      icon: Shield,
      items: [
        {
          name: "SOC2 Type II & GDPR Compliant",
          tooltip: "Industry-standard data privacy protection guarantees.",
          free: true,
          pro: true,
          team: true,
        },
        {
          name: "SSO / SAML Login",
          tooltip: "Enforce corporate Single Sign-On policies.",
          free: false,
          pro: false,
          team: true,
        },
        {
          name: "Audit Logs & Access Controls",
          tooltip: "Track change histories and set member permissions.",
          free: false,
          pro: false,
          team: true,
        },
        {
          name: "Dedicated SLA Guarantee",
          tooltip: "Guaranteed platform availability contract.",
          free: "—",
          pro: "—",
          team: "99.9%",
        },
      ],
    },
  ];

  const faqs = [
    {
      q: "Can I cancel or change my plan anytime?",
      a: "Yes, you can upgrade, downgrade, or cancel your subscription at any time directly from your account billing settings.",
    },
    {
      q: "Are there any hidden response limits on the Free plan?",
      a: "No! Enjoy unlimited forms and responses on the Free plan so you can collect data without worrying about artificial caps.",
    },
    {
      q: "What payment methods do you accept?",
      a: "We accept UPI, Net Banking, major credit/debit cards (Visa, MasterCard, Rupay), as well as international cards.",
    },
    {
      q: "Is there a discount for non-profits or educational institutions?",
      a: "Yes! We offer an additional 20% discount for verified non-profit organizations and educational institutions. Contact our support team to apply.",
    },
  ];

  const renderCell = (val, isPro = false) => {
    if (val === true) {
      return (
        <div className="inline-flex h-5 w-5 items-center justify-center rounded-sm bg-emerald-500 text-white shadow-xs">
          <Check className="h-3.5 w-3.5" strokeWidth={3} />
        </div>
      );
    }
    if (val === false) {
      return (
        <div className="inline-flex h-5 w-5 items-center justify-center rounded-sm bg-rose-500/10 text-rose-500 border border-rose-500/20">
          <X className="h-3.5 w-3.5" strokeWidth={3} />
        </div>
      );
    }
    return (
      <span
        className={`text-xs ${
          isPro ? "font-bold text-primary-600" : "font-medium text-slate-700"
        }`}
      >
        {val}
      </span>
    );
  };

  return (
    <div className="pricing-page relative min-h-screen bg-slate-50 pt-24 pb-20 font-sans antialiased selection:bg-primary-500 selection:text-white">
      <style>{`
        .pricing-page h1 { font-size: clamp(2.25rem, 4.4vw, 3.5rem) !important; line-height: 1.1; }
        .pricing-page h2 { font-size: clamp(1.875rem, 3vw, 2.375rem) !important; line-height: 1.18; }
        .pricing-page h3 { font-size: clamp(1.375rem, 1.8vw, 1.5rem) !important; }
        .pricing-page [class~="text-base"] { font-size: 0.97rem !important; }
        .pricing-page [class~="text-lg"] { font-size: 1.0625rem !important; }
      `}</style>
      {/* Background glow */}

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* HERO */}
        <div className="relative mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full bg-primary-500/10 border border-primary-500/20 px-4 py-1.5 text-xs font-semibold text-primary-600">
              <Zap className="h-3.5 w-3.5 fill-primary-500 text-primary-500" />
              <span>Simple & Transparent Pricing</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl sm:leading-[1.05]"
          >
            Build forms for free. <br className="hidden sm:inline" />
            <span className="text-primary-600">
              Upgrade as you scale.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-5 max-w-2xl text-base text-slate-600 sm:text-lg"
          >
            Create unlimited forms and collect responses without limits. Save up to 20% with annual billing.
          </motion.p>

          {/* Billing Switcher */}
          <motion.div
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25 }}
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white p-1.5 shadow-xs transition-all duration-300"
          >
            <button
              onClick={() => setIsAnnual(false)}
              className={`cursor-pointer rounded-full px-6 py-2.5 text-xs font-semibold transition-all duration-200 ${
                !isAnnual
                  ? "bg-slate-900 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Monthly billing
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`flex cursor-pointer items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold transition-all duration-200 ${
                isAnnual
                  ? "bg-primary-600 text-white shadow-xs shadow-primary-500/20"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Annual billing
              <AnimatePresence>
                {isAnnual && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8, width: 0 }}
                    animate={{ opacity: 1, scale: 1, width: "auto" }}
                    exit={{ opacity: 0, scale: 0.8, width: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden whitespace-nowrap rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white"
                  >
                    Save 20%
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-8 border-y border-slate-200/80 py-4 text-xs font-medium text-slate-600"
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary-600" />
              <span>SOC2 Type II Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-primary-600" />
              <span>256-bit SSL Security</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe2 className="h-4 w-4 text-primary-600" />
              <span>GDPR Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <CreditCard className="h-4 w-4 text-amber-600" />
              <span>UPI & Card Payments</span>
            </div>
          </motion.div>
        </div>

        {/* PRICING CARDS */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 items-stretch max-w-5xl mx-auto">
          {plans.map((plan, idx) => {
            const price = isAnnual ? plan.priceAnnual : plan.priceMonthly;

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * idx + 0.3 }}
                className={`relative flex flex-col justify-between rounded-2xl p-8 transition-all duration-300 ${
                  plan.popular
                    ? "bg-primary-50 border-2 border-primary-500 shadow-xl"
                    : "bg-slate-100/60 border border-slate-900/10 shadow-xs hover:border-slate-900/20"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="rounded-full bg-primary-600 px-4 py-1 text-[11px] font-extrabold uppercase tracking-widest text-white shadow-md">
                      {plan.badgeText}
                    </span>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between">
                    <h3 className={`text-2xl font-bold ${plan.popular ? "text-primary-600" : "text-slate-900"}`}>
                      {plan.name}
                    </h3>
                    {plan.popular && (
                      <Zap className="h-5 w-5 fill-primary-500 text-primary-500" />
                    )}
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-slate-500 h-10">
                    {plan.description}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-slate-900">
                      ₹{price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      / month
                    </span>
                  </div>

                  <div className="my-6 h-px w-full bg-slate-200/80" />

                  <ul className="space-y-3.5">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center text-primary-500">
                          <Check className="h-4 w-4" strokeWidth={2.5} />
                        </div>
                        <span className={`text-xs font-semibold leading-tight ${
                          i === 0 && plan.name !== "Free" ? "text-slate-900 font-bold" : "text-slate-700"
                        }`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  {plan.buttonVariant === "primary" ? (
                    <Button className="group h-12 w-full cursor-pointer rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs tracking-wide shadow-md shadow-primary-600/20 transition-all duration-200 flex items-center justify-center gap-2">
                      <span>{plan.buttonText}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  ) : (
                    <Button className="h-12 w-full cursor-pointer rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-bold text-xs tracking-wide shadow-xs transition-all duration-200">
                      {plan.buttonText}
                    </Button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ================= FEATURE MATRIX TABLE (CLEAN WITHOUT BACKGROUND HOVER/CELL HIGHLIGHT) ================= */}
        <div className="mt-16 md:mt-24">
          <div className="mx-auto max-w-xl text-center mb-10">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-primary-500/10 border border-primary-500/20 px-4 py-1.5 text-xs font-semibold text-primary-600">
              <Layers className="h-3.5 w-3.5" />
              <span>Full Feature Matrix</span>
            </div>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Compare features side-by-side
            </h2>
            <p className="mt-2 text-xs text-slate-500 sm:text-sm">
              An in-depth breakdown of capabilities to help you make the right choice.
            </p>
          </div>

          {/* DESKTOP TABLE HEADER CARD */}
          <div className="hidden md:block mb-6 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/90 backdrop-blur-md text-white shadow-xl shadow-slate-950/20">
            <div className="grid grid-cols-12 items-center">
              <div className="col-span-4 p-5">
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary-400">
                  Plan Comparison
                </span>
                <h3 className="text-base font-bold text-white">Features Overview</h3>
              </div>
              <div className="col-span-8 grid grid-cols-3 divide-x divide-slate-800 text-center">
                <div className="py-4 px-3">
                  <span className="text-[10px] font-bold uppercase text-slate-400">Starter</span>
                  <div className="text-sm font-bold text-white">Free</div>
                </div>
                <div className="relative py-4 px-3 bg-primary-600/20">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase text-primary-400">
                    <Sparkles className="h-2.5 w-2.5" /> Professional
                  </span>
                  <div className="text-sm font-bold text-white">Pro</div>
                </div>
                <div className="py-4 px-3">
                  <span className="text-[10px] font-bold uppercase text-slate-400">Enterprise</span>
                  <div className="text-sm font-bold text-white">Team</div>
                </div>
              </div>
            </div>
          </div>

          {/* DESKTOP TABLE SECTIONS - NO CELL OR ROW BACKGROUND HOVER */}
          <div className="hidden md:block space-y-8">
            {comparisonFeatures.map((section) => {
              const SectionIcon = section.icon;
              return (
                <div
                  key={section.category}
                  className="overflow-hidden rounded-2xl border border-slate-200/80 bg-transparent backdrop-blur-xs shadow-2xl shadow-slate-300/40"
                >
                  {/* Category Banner */}
                  <div className="grid grid-cols-12 items-center bg-slate-100/40 border-b border-slate-200/80 px-5 py-3">
                    <div className="col-span-12 flex items-center gap-2 text-xs font-bold tracking-wider text-slate-800 uppercase">
                      <SectionIcon className="h-4 w-4 text-primary-600" />
                      <span>{section.category}</span>
                    </div>
                  </div>

                  {/* Feature Rows */}
                  <div className="divide-y divide-slate-200/60">
                    {section.items.map((item) => (
                      <div
                        key={item.name}
                        className="grid grid-cols-12 items-center text-xs py-3.5"
                      >
                        <div className="col-span-4 flex items-center gap-2 px-5 font-medium text-slate-700">
                          <span className="truncate">{item.name}</span>
                          {item.tooltip && (
                            <div className="group/tooltip relative flex items-center">
                              <Info className="h-3.5 w-3.5 cursor-pointer text-slate-400 transition-colors hover:text-primary-500" />
                              <div className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 -translate-x-1/2 opacity-0 transition-all duration-200 group-hover/tooltip:opacity-100">
                                <div className="whitespace-nowrap rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-[11px] font-medium text-white shadow-xl">
                                  {item.tooltip}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                        <div className="col-span-8 grid grid-cols-3 divide-x divide-slate-200/60 text-center">
                          <div className="flex items-center justify-center px-2">{renderCell(item.free)}</div>
                          <div className="flex items-center justify-center px-2">{renderCell(item.pro, true)}</div>
                          <div className="flex items-center justify-center px-2">{renderCell(item.team)}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* MOBILE ACCORDION CARD VIEW */}
          <div className="mt-8 space-y-6 md:hidden">
            {comparisonFeatures.map((section) => {
              const SectionIcon = section.icon;
              const isCollapsed = collapsedCategories[section.category];

              return (
                <div
                  key={section.category}
                  className="overflow-hidden rounded-2xl border border-slate-200/80 bg-transparent backdrop-blur-xs shadow-2xl shadow-slate-300/50"
                >
                  <button
                    onClick={() => toggleCategory(section.category)}
                    className="flex w-full cursor-pointer items-center justify-between bg-slate-100/40 p-4 text-left transition-colors hover:bg-slate-100/60 border-b border-slate-200/60"
                  >
                    <div className="flex items-center gap-2">
                      <SectionIcon className="h-4 w-4 text-primary-500" />
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-900">
                        {section.category}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 text-slate-400 transition-transform ${
                        isCollapsed ? "" : "rotate-180"
                      }`}
                    />
                  </button>

                  {!isCollapsed && (
                    <div className="divide-y divide-slate-200/60">
                      {section.items.map((item) => (
                        <div key={item.name} className="p-3.5 space-y-2.5">
                          <div className="text-xs font-semibold text-slate-900">
                            {item.name}
                          </div>

                          <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-100/30 p-2.5 text-center border border-slate-200/50">
                            <div>
                              <div className="text-[10px] font-medium text-slate-400 uppercase">Free</div>
                              <div className="mt-1 flex justify-center">{renderCell(item.free)}</div>
                            </div>
                            <div>
                              <div className="text-[10px] font-bold text-primary-600 uppercase">Pro</div>
                              <div className="mt-1 flex justify-center">{renderCell(item.pro, true)}</div>
                            </div>
                            <div>
                              <div className="text-[10px] font-medium text-slate-400 uppercase">Team</div>
                              <div className="mt-1 flex justify-center">{renderCell(item.team)}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* FAQ SECTION */}
        <div className="mt-20 md:mt-28">
          <div className="mx-auto max-w-xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary-100 px-3 py-1 text-xs font-bold uppercase text-primary-600">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>Questions?</span>
            </div>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-xs text-slate-500 sm:text-sm">
              Everything you need to know about our plans, billing, and trial options.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-3xl space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white/80 shadow-xs backdrop-blur-md transition-all duration-200 hover:border-primary-200"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="flex w-full cursor-pointer items-center justify-between p-5 text-left text-sm font-semibold text-slate-900 transition-colors hover:text-primary-600"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-primary-500" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="border-t border-slate-100 px-5 pb-5 pt-3 text-xs leading-relaxed text-slate-600">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
