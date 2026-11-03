import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Camera,
  Check,
  ChevronRight,
  CreditCard,
  FileText,
  KeyRound,
  LockKeyhole,
  LogOut,
  Mail,
  MapPin,
  Pencil,
  Save,
  ShieldCheck,
  User,
  UserRound,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const defaultUser = {
  name: "Aniket Jadhav",
  email: "aj6144089@gmail.com",
  plan: "Free",
  location: "India",
  bio: "Building better forms and simpler experiences with LoyaNox.",
  joined: "October 2026",
};

const tabs = [
  { id: "overview", label: "Overview", icon: UserRound },
  { id: "profile", label: "Personal details", icon: User },
  { id: "security", label: "Security", icon: ShieldCheck },
  { id: "billing", label: "Plan & billing", icon: CreditCard },
];

function getInitials(name = "User") {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "U"
  );
}

function Field({ label, value, onChange, type = "text", placeholder }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-slate-600">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-primary-400 focus:ring-4 focus:ring-primary-500/10"
      />
    </label>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-6">
      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary-600">
        {eyebrow}
      </p>
      <h2 className="mt-1 text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">
        {title}
      </h2>
      {description && (
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-500">
          {description}
        </p>
      )}
    </div>
  );
}

export default function ProfilePage({
  user: incomingUser,
  onSaveProfile,
  onLogout,
}) {
  const user = { ...defaultUser, ...incomingUser };
  const [activeTab, setActiveTab] = useState("overview");
  const [isEditing, setIsEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [profile, setProfile] = useState(user);

  const initials = useMemo(() => getInitials(profile.name), [profile.name]);
  const isFreePlan = profile.plan?.toLowerCase() === "free";

  const updateField = (field) => (event) => {
    setSaved(false);
    setProfile((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleSave = async (event) => {
    event.preventDefault();

    if (onSaveProfile) {
      await onSaveProfile(profile);
    }

    setSaved(true);
    setIsEditing(false);
  };

  const selectTab = (tabId) => {
    setActiveTab(tabId);
    setSaved(false);
  };

  return (
    <main className="min-h-screen bg-slate-50/70 px-4 pb-16 pt-20 font-sans text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Page heading */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Link
              to="/"
              className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition-colors hover:text-primary-600"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to home
            </Link>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary-600">
              Account settings
            </p>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Your profile
            </h1>
            <p className="mt-1.5 text-sm text-slate-500">
              Manage your personal information, plan, and account security.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {saved && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                <Check className="h-3.5 w-3.5" />
                Changes saved
              </span>
            )}
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsEditing((current) => !current)}
              className="h-9 gap-1.5 rounded-full border-slate-200 bg-white px-3.5 text-xs font-bold text-slate-700 shadow-none hover:border-primary-300 hover:bg-primary-50 hover:text-primary-600"
            >
              {isEditing ? (
                <>
                  <X className="h-3.5 w-3.5" />
                  Cancel
                </>
              ) : (
                <>
                  <Pencil className="h-3.5 w-3.5" />
                  Edit profile
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Profile hero */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mb-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="h-20 bg-gradient-to-r from-primary-600 via-primary-500 to-blue-400 sm:h-24" />
          <div className="relative px-5 pb-5 sm:px-7 sm:pb-6">
            <div className="-mt-9 flex flex-col gap-4 sm:-mt-11 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-end gap-3">
                <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-4 border-white bg-primary-50 text-xl font-extrabold text-primary-700 shadow-md sm:h-24 sm:w-24">
                  {initials}
                  <button
                    type="button"
                    aria-label="Change profile photo"
                    className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-slate-900 text-white shadow-sm transition hover:bg-primary-600"
                  >
                    <Camera className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="pb-1">
                  <h2 className="text-lg font-extrabold text-slate-950">
                    {profile.name || "Your name"}
                  </h2>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                    <Mail className="h-3.5 w-3.5" />
                    {profile.email || "No email added"}
                  </p>
                </div>
              </div>

              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-3 py-1.5 text-xs font-bold text-primary-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {profile.plan || "Free"} plan
              </div>
            </div>
          </div>
        </motion.section>

        <div className="grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
          {/* Settings navigation */}
          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
            <nav aria-label="Profile settings" className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => selectTab(tab.id)}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-bold transition-all ${
                      isActive
                        ? "bg-primary-50 text-primary-700"
                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4" />
                      {tab.label}
                    </span>
                    {isActive && <ChevronRight className="h-3.5 w-3.5" />}
                  </button>
                );
              })}
            </nav>

            <div className="my-2 border-t border-slate-100" />

            <button
              type="button"
              onClick={onLogout}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-bold text-red-600 transition-colors hover:bg-red-50"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          </aside>

          {/* Main content */}
          <div className="min-w-0">
            {activeTab === "overview" && (
              <div className="space-y-6">
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                  <SectionHeading
                    eyebrow="Profile overview"
                    title="Welcome back"
                    description="Here is a quick summary of your LoyaNox account."
                  />

                  <div className="grid gap-3 sm:grid-cols-3">
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                      <FileText className="h-4 w-4 text-primary-600" />
                      <p className="mt-4 text-xl font-extrabold text-slate-950">0</p>
                      <p className="mt-0.5 text-xs text-slate-500">Forms created</p>
                    </div>
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                      <Check className="h-4 w-4 text-emerald-500" />
                      <p className="mt-4 text-xl font-extrabold text-slate-950">Active</p>
                      <p className="mt-0.5 text-xs text-slate-500">Account status</p>
                    </div>
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                      <MapPin className="h-4 w-4 text-primary-600" />
                      <p className="mt-4 truncate text-xl font-extrabold text-slate-950">
                        {profile.location || "—"}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">Location</p>
                    </div>
                  </div>
                </section>

                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                  <SectionHeading
                    eyebrow="Personal details"
                    title="Your information"
                    description="Keep your profile details up to date so your account stays personalized."
                  />

                  {isEditing ? (
                    <form onSubmit={handleSave} className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Full name" value={profile.name} onChange={updateField("name")} />
                        <Field label="Email address" value={profile.email} onChange={updateField("email")} type="email" />
                        <Field label="Location" value={profile.location} onChange={updateField("location")} placeholder="City or country" />
                        <Field label="Member since" value={profile.joined} onChange={updateField("joined")} />
                      </div>
                      <label className="block">
                        <span className="mb-1.5 block text-xs font-semibold text-slate-600">Short bio</span>
                        <textarea
                          value={profile.bio}
                          onChange={updateField("bio")}
                          rows={3}
                          className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-primary-400 focus:ring-4 focus:ring-primary-500/10"
                        />
                      </label>
                      <div className="flex justify-end">
                        <Button type="submit" className="h-9 gap-1.5 rounded-full bg-primary-500 px-4 text-xs font-bold text-white hover:bg-primary-600">
                          <Save className="h-3.5 w-3.5" />
                          Save changes
                        </Button>
                      </div>
                    </form>
                  ) : (
                    <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Full name</p>
                        <p className="mt-1 text-sm font-bold text-slate-900">{profile.name || "Not added"}</p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Email address</p>
                        <p className="mt-1 truncate text-sm font-bold text-slate-900">{profile.email || "Not added"}</p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Location</p>
                        <p className="mt-1 text-sm font-bold text-slate-900">{profile.location || "Not added"}</p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Member since</p>
                        <p className="mt-1 text-sm font-bold text-slate-900">{profile.joined || "Not available"}</p>
                      </div>
                      <div className="sm:col-span-2">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">About you</p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">{profile.bio || "Add a short bio from Edit profile."}</p>
                      </div>
                    </div>
                  )}
                </section>
              </div>
            )}

            {activeTab === "profile" && (
              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <SectionHeading
                  eyebrow="Personal details"
                  title="Edit your profile"
                  description="Update the information displayed across your LoyaNox account."
                />
                {!isEditing && (
                  <Button
                    type="button"
                    onClick={() => setIsEditing(true)}
                    className="mb-5 h-9 gap-1.5 rounded-full bg-primary-500 px-4 text-xs font-bold text-white hover:bg-primary-600"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Start editing
                  </Button>
                )}
                {isEditing ? (
                  <form onSubmit={handleSave} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Full name" value={profile.name} onChange={updateField("name")} />
                      <Field label="Email address" value={profile.email} onChange={updateField("email")} type="email" />
                      <Field label="Location" value={profile.location} onChange={updateField("location")} />
                      <Field label="Member since" value={profile.joined} onChange={updateField("joined")} />
                    </div>
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold text-slate-600">Short bio</span>
                      <textarea value={profile.bio} onChange={updateField("bio")} rows={4} className="w-full resize-none rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-primary-400 focus:ring-4 focus:ring-primary-500/10" />
                    </label>
                    <Button type="submit" className="h-9 gap-1.5 rounded-full bg-primary-500 px-4 text-xs font-bold text-white hover:bg-primary-600">
                      <Save className="h-3.5 w-3.5" />
                      Save changes
                    </Button>
                  </form>
                ) : (
                  <p className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">Select “Start editing” to update your details.</p>
                )}
              </section>
            )}

            {activeTab === "security" && (
              <section className="space-y-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                  <SectionHeading
                    eyebrow="Account protection"
                    title="Security settings"
                    description="Keep your account protected with a strong password and secure access habits."
                  />
                  <div className="divide-y divide-slate-100">
                    <button type="button" className="flex w-full items-center justify-between gap-4 py-4 text-left first:pt-0 last:pb-0">
                      <span className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50 text-primary-600"><KeyRound className="h-4 w-4" /></span>
                        <span><span className="block text-sm font-bold text-slate-900">Change password</span><span className="mt-0.5 block text-xs text-slate-500">Update your account password regularly.</span></span>
                      </span>
                      <ChevronRight className="h-4 w-4 text-slate-400" />
                    </button>
                    <button type="button" className="flex w-full items-center justify-between gap-4 py-4 text-left">
                      <span className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600"><LockKeyhole className="h-4 w-4" /></span>
                        <span><span className="block text-sm font-bold text-slate-900">Two-factor authentication</span><span className="mt-0.5 block text-xs text-slate-500">Add an extra layer of protection to your account.</span></span>
                      </span>
                      <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-bold text-slate-500">Coming soon</span>
                    </button>
                  </div>
                </div>
              </section>
            )}

            {activeTab === "billing" && (
              <section className="space-y-4">
                <div className="rounded-2xl border border-primary-200 bg-gradient-to-br from-primary-50 to-white p-5 shadow-sm sm:p-6">
                  <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary-600">Current plan</p>
                      <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950">{profile.plan || "Free"}</h2>
                      <p className="mt-1 text-sm text-slate-500">A simple starting point for building and publishing forms.</p>
                    </div>
                    <span className="inline-flex h-fit items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-primary-700 shadow-sm ring-1 ring-primary-100"><Check className="h-3.5 w-3.5" /> Active</span>
                  </div>
                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {[
                      "Unlimited forms",
                      "Unlimited responses",
                      "Basic integrations",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-2 rounded-xl border border-white bg-white/80 px-3 py-2.5 text-xs font-semibold text-slate-600"><Check className="h-3.5 w-3.5 text-emerald-500" />{item}</div>
                    ))}
                  </div>
                  {isFreePlan && (
                    <Button type="button" className="mt-6 h-9 rounded-full bg-primary-500 px-4 text-xs font-bold text-white hover:bg-primary-600">Explore Pro plan</Button>
                  )}
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                  <SectionHeading eyebrow="Billing history" title="Payment details" description="Your payment methods and invoices will appear here when you upgrade." />
                  <div className="flex items-center gap-3 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-4"><CreditCard className="h-5 w-5 text-slate-400" /><p className="text-sm text-slate-500">No payment method added yet.</p></div>
                </div>
              </section>
            )}

            {/* Danger zone */}
            <section className="mt-6 rounded-2xl border border-red-200 bg-red-50/40 p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm font-bold text-red-700">Danger zone</p>
                  <p className="mt-1 text-xs leading-relaxed text-red-600/80">Deleting your account is permanent and removes your profile and forms.</p>
                </div>
                <Button type="button" variant="outline" className="h-9 rounded-full border-red-200 bg-white px-4 text-xs font-bold text-red-600 shadow-none hover:border-red-400 hover:bg-red-50">Delete account</Button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
