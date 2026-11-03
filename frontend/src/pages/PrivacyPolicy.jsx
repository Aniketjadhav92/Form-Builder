import { Link } from "react-router-dom";
import SeoHead from "@/components/common/SeoHead";

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-white px-6 py-24 text-slate-900">
      <SeoHead title="Privacy policy" description="Learn how LoyaNox handles account, form response, analytics, and cookie data." path="/privacy" />
      <article className="mx-auto max-w-3xl">
        <Link to="/" className="text-sm font-semibold text-primary-600 hover:underline">← Back to LoyaNox</Link>
        <h1 className="mt-8 text-4xl font-black tracking-tight">Privacy Policy</h1>
        <p className="mt-3 text-sm text-slate-500">Last updated: October 12, 2026</p>
        <div className="mt-10 space-y-8 text-sm leading-7 text-slate-600">
          <section><h2 className="text-xl font-bold text-slate-950">Information we collect</h2><p className="mt-2">LoyaNox may collect account details such as your name and email address, form configuration data, form responses, and technical information needed to keep the service secure and reliable.</p></section>
          <section><h2 className="text-xl font-bold text-slate-950">How we use information</h2><p className="mt-2">We use this information to authenticate accounts, provide the form-builder service, store and deliver forms, process submissions, provide support, and improve product performance.</p></section>
          <section><h2 className="text-xl font-bold text-slate-950">Analytics and cookies</h2><p className="mt-2">If analytics is configured, LoyaNox may use Google Analytics to understand aggregate page usage and product performance. Analytics identifiers are configured by the site owner and may be disabled by the site owner or through browser controls.</p></section>
          <section><h2 className="text-xl font-bold text-slate-950">Sharing and service providers</h2><p className="mt-2">We do not sell personal information. Data may be processed by infrastructure and integrations configured by the workspace owner, such as MongoDB, Notion, analytics, hosting, and spam-protection providers.</p></section>
          <section><h2 className="text-xl font-bold text-slate-950">Security and retention</h2><p className="mt-2">We use authentication controls and access restrictions appropriate to the service. Workspace owners control the forms and responses they create and should configure retention periods appropriate to their organization.</p></section>
          <section><h2 className="text-xl font-bold text-slate-950">Contact</h2><p className="mt-2">For privacy questions or data requests, contact the LoyaNox service owner through the support channel published for your workspace.</p></section>
        </div>
      </article>
    </main>
  );
}
