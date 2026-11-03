"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  ArrowRight,
  Zap,
  Rocket,
  Building2,
  ShieldCheck,
  Sparkles,
  Layers,
  Lock,
  LineChart,
} from "lucide-react";

import { Button } from "@/components/ui/button";

// --- Pricing Data ---
const plans = [
  {
    name: "Free",
    description: "For individuals & casual creators starting out.",
    priceMonthly: 0,
    priceAnnual: 0,
    icon: Zap,
    featured: false,
    badge: null,
    buttonText: "Get Started Free",
    buttonVariant: "outline",
    features: [
      "Unlimited forms & responses",
      "Basic field types & customization",
      "Standard webhooks & integrations",
      "Export to CSV & Excel",
      "Community support",
    ],
  },
  {
    name: "Pro",
    description: "For professionals needing advanced features & branding.",
    priceMonthly: 3499,
    priceAnnual: 2799,
    icon: Rocket,
    featured: true,
    badge: "Most Popular",
    buttonText: "Start 14-Day Free Trial",
    buttonVariant: "default",
    features: [
      "Everything in Free, plus:",
      "Remove form branding",
      "Custom domains & metadata",
      "File uploads up to 1GB",
      "Advanced conditional logic",
      "Priority email support",
    ],
  },
  {
    name: "Team",
    description: "For growing teams collaborating on high-volume forms.",
    priceMonthly: 8999,
    priceAnnual: 7499,
    icon: Building2,
    featured: false,
    badge: null,
    buttonText: "Contact Sales",
    buttonVariant: "outline",
    features: [
      "Everything in Pro, plus:",
      "Unlimited team workspaces",
      "Granular access control & roles",
      "SSO & SAML authentication",
      "Dedicated account manager",
      "99.9% uptime SLA",
    ],
  },
];

// --- Feature Data ---
const featureList = [
  {
    icon: Sparkles,
    title: "AI-Powered Generation",
    description: "Build intricate form flows in seconds simply by describing your exact requirements.",
  },
  {
    icon: Layers,
    title: "Conditional Logic",
    description: "Branch dynamic questions effortlessly based on user inputs and previous selections.",
  },
  {
    icon: LineChart,
    title: "Real-time Analytics",
    description: "Track submission rates, drop-off points, and completion metrics with clean visual dashboards.",
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    description: "End-to-end encryption, SOC2 compliance, and strict GDPR compliance standards out-of-the-box.",
  },
];

export default function FullPage() {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-primary-500 selection:text-white font-sans antialiased">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 lg:pb-24">
        <div className="mx-auto max-w-5xl px-6 text-center">
          {/* Signature Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block cursor-pointer"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-500 px-5 py-2 text-xs font-bold uppercase tracking-widest text-white border border-primary-400/30 shadow-[0_6px_14px_-3px_rgba(45,91,255,0.35)] leading-none select-none">
              <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
              Next Generation Form Builder
            </span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl"
          >
            Build smart forms <br className="hidden sm:block" />
            <span className="text-primary-600">
              in seconds, not hours.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-sm text-slate-600 sm:text-base leading-relaxed"
          >
            Empower your workflow with AI-driven form components, advanced logic, and smooth integrations. Collect responses seamlessly.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Button size="lg" className="w-full h-12 rounded-full bg-primary-500 hover:bg-primary-600 text-white font-semibold shadow-lg shadow-primary-500/20 sm:w-auto px-8 cursor-pointer">
              Start Free Trial <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="w-full h-12 rounded-full border-slate-300 text-slate-700 hover:bg-slate-100/80 font-semibold sm:w-auto px-8 cursor-pointer">
              View Demo
            </Button>
          </motion.div>
        </div>
      </section>

      {/* 2. Features Section */}
      <section id="capabilities" className="relative bg-white pt-0 pb-16 sm:pt-0 sm:pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center rounded-full bg-primary-500 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-white border border-primary-400/30 shadow-[0_6px_14px_-3px_rgba(45,91,255,0.35)] cursor-pointer leading-none select-none">
              Capabilities
            </span>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Everything you need to capture better data
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featureList.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -6 }}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:border-primary-300 hover:shadow-xl hover:shadow-primary-500/5 cursor-pointer"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-500 text-white shadow-md shadow-primary-500/20 group-hover:scale-105 transition-transform">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-base font-bold text-slate-900 tracking-tight">{feature.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Pricing Section */}
      <section id="pricing" className="relative bg-slate-50/70 pt-0 pb-16 sm:pt-0 sm:pb-24">
        <div className="mx-auto max-w-6xl px-6">

          {/* Section Header */}
          <div className="mx-auto max-w-2xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center rounded-full bg-primary-500 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-white border border-primary-400/30 shadow-[0_6px_14px_-3px_rgba(45,91,255,0.35)] cursor-pointer leading-none select-none"
            >
              Flexible Plans
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="mt-4 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-4xl"
            >
              Simple pricing for{" "}
              <span className="text-primary-600">
                every team
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="mt-3 text-sm text-slate-500 sm:text-base"
            >
              Start for free and upgrade as your forms scale. Save up to 20% with annual billing.
            </motion.p>

            {/* Billing Switcher */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              viewport={{ once: true }}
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
          </div>

          {/* Pricing Cards Grid */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto items-stretch">
            {plans.map((plan, index) => {
              const Icon = plan.icon;
              const price = isAnnual ? plan.priceAnnual : plan.priceMonthly;

              return (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -6 }}
                  className={`relative flex flex-col justify-between rounded-2xl border bg-white p-6 transition-all duration-300 cursor-pointer ${
                    plan.featured
                      ? "border-primary-500 shadow-xl shadow-primary-500/10 ring-1 ring-primary-500"
                      : "border-slate-200/80 shadow-xs hover:border-primary-300 hover:shadow-md"
                  }`}
                >
                  {/* Popular Badge */}
                  {plan.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary-500 px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-md shadow-primary-500/20 leading-none">
                      {plan.badge}
                    </div>
                  )}

                  <div>
                    {/* Card Header */}
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                          plan.featured
                            ? "bg-primary-500 text-white shadow-sm"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </div>

                      <span className="text-xs uppercase font-bold tracking-wider text-slate-400">
                        {plan.name}
                      </span>
                    </div>

                    {/* Pricing */}
                    <div className="mt-6 flex items-baseline gap-1">
                      <span className="text-3xl font-extrabold tracking-tight text-slate-950">
                        ₹{price.toLocaleString("en-IN")}
                      </span>
                      <span className="text-xs text-slate-400 font-medium">
                        / month
                      </span>
                    </div>

                    {/* Description */}
                    <p className="mt-2 text-xs leading-relaxed text-slate-500">
                      {plan.description}
                    </p>

                    {/* Action Button */}
                    <Button
                      variant={plan.buttonVariant}
                      className={`group mt-6 w-full h-10 gap-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        plan.featured
                          ? "bg-primary-500 hover:bg-primary-600 text-white shadow-md shadow-primary-500/20"
                          : "border-slate-200 text-slate-900 hover:bg-slate-50"
                      }`}
                    >
                      {plan.buttonText}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Button>

                    {/* Feature Divider */}
                    <div className="my-6 border-t border-slate-100" />

                    {/* Features List */}
                    <ul className="space-y-2.5">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <div
                            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                              plan.featured
                                ? "bg-primary-100 text-primary-600"
                                : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                          </div>
                          <span className="text-xs text-slate-600 font-medium">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

    </div>
  );
}