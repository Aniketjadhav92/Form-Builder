import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles } from "lucide-react";
import SeoHead from "@/components/common/SeoHead";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-16 text-center">
      <SeoHead title="Page not found" description="The LoyaNox page you requested could not be found." path="/404" />
      <div className="max-w-md">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-600 text-white shadow-lg shadow-primary-500/20">
          <Sparkles className="h-7 w-7" />
        </div>
        <p className="mt-8 text-sm font-bold uppercase tracking-[0.25em] text-primary-600">404</p>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-950">This page wandered off.</h1>
        <p className="mt-3 text-sm leading-6 text-slate-500">The link may be outdated or the page may have moved. Let&apos;s get you back to LoyaNox.</p>
        <Link to="/" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-primary-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-primary-500/20 transition hover:-translate-y-0.5">
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>
      </div>
    </main>
  );
}
