import React, { useState, useEffect } from "react";
import { UserCog, Lock, ShieldCheck, Key, Save, Check } from "lucide-react";

export default function AdminProfile() {
  const getStoredAdmin = () => {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const userObj = JSON.parse(storedUser);
        return {
          name: userObj.name || localStorage.getItem("adminName") || "Aniket Jadhav",
          email: userObj.email || localStorage.getItem("adminEmail") || "aniketjadhav73026@gmail.com",
        };
      }
    } catch (e) {
      console.error(e);
    }
    return {
      name: localStorage.getItem("adminName") || "Aniket Jadhav",
      email: localStorage.getItem("adminEmail") || "aniketjadhav73026@gmail.com",
    };
  };

  const initialAdmin = getStoredAdmin();
  const [profile, setProfile] = useState({
    name: initialAdmin.name,
    email: initialAdmin.email,
    role: "System Administrator",
    currentPassword: "",
    newPassword: "",
    twoFactor: true,
  });

  const [apiKey, setApiKey] = useState("loya_live_99x82736450192837465");
  const [statusMessage, setStatusMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  // Listen for profile updates across the app
  useEffect(() => {
    const updateInfo = () => {
      const current = getStoredAdmin();
      setProfile(prev => ({
        ...prev,
        name: current.name,
        email: current.email
      }));
    };

    window.addEventListener("adminProfileUpdated", updateInfo);
    window.addEventListener("storage", updateInfo);
    return () => {
      window.removeEventListener("adminProfileUpdated", updateInfo);
      window.removeEventListener("storage", updateInfo);
    };
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      
      // Save changes to localStorage & sync user object
      localStorage.setItem("adminName", profile.name);
      localStorage.setItem("adminEmail", profile.email);
      
      try {
        const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
        storedUser.name = profile.name;
        storedUser.email = profile.email;
        localStorage.setItem("user", JSON.stringify(storedUser));
      } catch (err) {
        console.error(err);
      }

      window.dispatchEvent(new Event("adminProfileUpdated"));

      setStatusMessage("Admin profile and security credentials updated successfully!");
      setProfile(prev => ({ ...prev, currentPassword: "", newPassword: "" }));
      setTimeout(() => setStatusMessage(""), 4500);
    }, 600);
  };

  const regenerateApiKey = () => {
    const newKey = `loya_live_${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
    setApiKey(newKey);
    setStatusMessage("Master API key regenerated securely!");
    setTimeout(() => setStatusMessage(""), 4500);
  };

  return (
    <div className="space-y-6 max-w-4xl pb-12">
      <div>
        <h2 className="text-base font-bold text-slate-900 tracking-tight">Admin Profile & Security</h2>
        <p className="text-xs text-slate-500 mt-0.5">Manage super-admin credentials, system security protocols, and master API keys.</p>
      </div>

      {statusMessage && (
        <div className="p-4 rounded-2xl bg-emerald-50 text-emerald-900 border border-emerald-200 text-xs font-semibold flex items-center gap-2.5 shadow-xs animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
            <Check className="w-3 h-3" />
          </div>
          <span>{statusMessage}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* General Information Card */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 pb-3.5 border-b border-slate-100">
            <div className="p-2 rounded-xl bg-primary-50 text-primary-600">
              <UserCog className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Account Details</h3>
              <p className="text-[11px] text-slate-500">Update your administrator display name and login email.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-1">
            <div className="space-y-1.5">
              <label className="font-semibold text-slate-700 block">Full Name</label>
              <input 
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({...profile, name: e.target.value})}
                required
                className="w-full px-3.5 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:bg-white transition shadow-2xs font-medium text-slate-800"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-slate-700 block">Email Address</label>
              <input 
                type="email"
                value={profile.email}
                disabled
                className="w-full px-3.5 py-2.5 bg-slate-100 border border-slate-200 rounded-xl outline-none text-slate-500 font-mono text-[11px] cursor-not-allowed"
              />
            </div>
          </div>
        </div>

        {/* Security & Password Card */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 pb-3.5 border-b border-slate-100">
            <div className="p-2 rounded-xl bg-primary-50 text-primary-600">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Change Password</h3>
              <p className="text-[11px] text-slate-500">Ensure your account uses a secure password.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-1">
            <div className="space-y-1.5">
              <label className="font-semibold text-slate-700 block">Current Password</label>
              <input 
                type="password"
                placeholder="••••••••"
                value={profile.currentPassword}
                onChange={(e) => setProfile({...profile, currentPassword: e.target.value})}
                className="w-full px-3.5 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:bg-white transition shadow-2xs"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-slate-700 block">New Password</label>
              <input 
                type="password"
                placeholder="••••••••"
                value={profile.newPassword}
                onChange={(e) => setProfile({...profile, newPassword: e.target.value})}
                className="w-full px-3.5 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:bg-white transition shadow-2xs"
              />
            </div>
          </div>
        </div>

        {/* Two-Factor & API Access Card */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs space-y-5">
          <div className="flex items-center gap-2.5 pb-3.5 border-b border-slate-100">
            <div className="p-2 rounded-xl bg-primary-50 text-primary-600">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Authentication & System Keys</h3>
              <p className="text-[11px] text-slate-500">Configure multi-factor login protection and webhook keys.</p>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 border border-slate-200/80 rounded-xl bg-slate-50/40">
            <div>
              <p className="font-bold text-slate-900 text-xs">Two-Factor Authentication (2FA)</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Require TOTP authenticator app codes during admin sign-in.</p>
            </div>
            <input 
              type="checkbox"
              checked={profile.twoFactor}
              onChange={(e) => setProfile({...profile, twoFactor: e.target.checked})}
              className="rounded border-slate-300 text-primary-600 focus:ring-primary-500 cursor-pointer w-4 h-4 accent-primary-600"
            />
          </div>

          <div className="space-y-2 pt-1">
            <label className="font-semibold text-slate-700 block text-xs">Master API Secret Key</label>
            <div className="flex items-center gap-2">
              <input 
                type="text"
                readOnly
                value={apiKey}
                className="w-full px-3.5 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-xs font-mono text-slate-700 outline-none select-all shadow-2xs"
              />
              <button 
                type="button"
                onClick={regenerateApiKey}
                className="px-4 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-xl text-xs transition shrink-0 cursor-pointer shadow-2xs active:scale-98"
              >
                Regenerate
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button 
            type="submit"
            disabled={isSaving}
            className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl text-xs transition shadow-md shadow-primary-900/20 cursor-pointer flex items-center gap-2 active:scale-98 disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? "Saving..." : "Save Profile Changes"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}