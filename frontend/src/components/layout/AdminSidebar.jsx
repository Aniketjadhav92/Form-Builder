import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  CreditCard,
  UserCog,
  LayoutTemplate,
  UsersRound,
  LogOut,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Users List", path: "/admin/users", icon: Users },
  { label: "Subscriptions", path: "/admin/subscriptions", icon: CreditCard },
  { label: "Template Creation", path: "/admin/templates", icon: LayoutTemplate },
  { label: "Profile Setting", path: "/admin/profile", icon: UserCog },
];

export { navItems };

export default function AdminSidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login", { replace: true });
  };

  return (
    <aside className="w-52 bg-white text-slate-700 flex flex-col border-r border-slate-200/80 shrink-0 sticky top-0 h-screen hidden md:flex z-30 shadow-2xs">
      <div className="p-4 border-b border-slate-100 flex items-center justify-between shrink-0">
        <Link to="/" className="flex items-center cursor-pointer select-none">
          <svg width="145" height="48" viewBox="0 0 130 42" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-8 w-auto object-contain">
            <text x="0" y="27" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="23" fill="#18181b">Loya</text>
            <text x="53" y="27" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="23" fill="#fbbf24">Nox</text>
            <line x1="55" y1="33" x2="92" y2="33" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="55" y1="37" x2="104" y2="37" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="55" y1="41" x2="116" y2="41" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
        </Link>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all group w-full ${
                isActive
                  ? "bg-primary-600 text-white shadow-md shadow-primary-500/25 font-bold"
                  : "bg-transparent hover:bg-primary-50/60 text-slate-600 hover:text-primary-600"
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-105 ${isActive ? "text-white" : "text-slate-400 group-hover:text-primary-600"}`} />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-slate-100 shrink-0 bg-white">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-between p-1 rounded-full bg-transparent hover:bg-red-600 border-0 outline-none transition-all cursor-pointer group shadow-2xs"
        >
          <div className="w-8 h-8 rounded-full bg-red-50 group-hover:bg-red-900 flex items-center justify-center transition-colors">
            <LogOut className="w-4 h-4 text-red-500 group-hover:text-white transition-colors" />
          </div>
          <span className="flex-1 text-center text-xs font-bold uppercase tracking-wider pr-8 text-red-600 group-hover:text-white transition-colors">Logout</span>
        </button>
      </div>
    </aside>
  );
}