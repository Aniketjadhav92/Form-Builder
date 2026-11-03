import { Link, useLocation } from "react-router-dom";
import { Check, ArrowRight, Sparkles } from "lucide-react";
import SeoHead from "@/components/common/SeoHead";

export default function ThankYou() {
  const { state } = useLocation();
  const title = state?.formTitle || "Thank you";
  const message = state?.successMessage || "Your response has been successfully submitted.";

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-16">
      <SeoHead title="Response received" description="Your LoyaNox form response was successfully submitted." path="/thank-you" />
      <div className="w-full max-w-lg rounded-3xl border border-primary-100 bg-white p-8 text-center shadow-xl shadow-primary-500/5 sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 text-primary-600">
          <Check className="h-8 w-8" />
        </div>
        <div className="mt-7 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary-600">
          <Sparkles className="h-4 w-4" /> Response received
        </div>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-950">{title}</h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">{message}</p>
        <Link to="/" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-primary-500/20 transition hover:-translate-y-0.5">
          Visit LoyaNox <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </main>
  );
}
