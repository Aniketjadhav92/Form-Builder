import React, { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { 
  Search, 
  Bell, 
  LogOut, 
  UserCog, 
  ArrowRight, 
  ShieldCheck,
  Check,
  Trash2
} from "lucide-react";
import { navItems } from "./AdminSidebar";
import { Button } from "@/components/ui/button";

import { API_BASE_URL } from "@/lib/api";

export default function AdminTopbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  // Live Database States
  const [searchableItems, setSearchableItems] = useState([]);
  const [notifications, setNotifications] = useState([]);

  // Helper to safely retrieve stored user data from localStorage
  const getStoredAdmin = () => {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const userObj = JSON.parse(storedUser);
        return {
          name: userObj.name || localStorage.getItem("adminName") || "Aniket Jadhav",
          email: userObj.email || localStorage.getItem("adminEmail") || "aniketjadhav73026@gmail.com"
        };
      }
    } catch (e) {
      console.error(e);
    }
    return {
      name: localStorage.getItem("adminName") || "Aniket Jadhav",
      email: localStorage.getItem("adminEmail") || "aniketjadhav73026@gmail.com"
    };
  };

  const initialAdmin = getStoredAdmin();
  const [adminName, setAdminName] = useState(initialAdmin.name);
  const [adminEmail, setAdminEmail] = useState(initialAdmin.email);

  const searchRef = useRef(null);
  const profileMenuRef = useRef(null);
  const notificationRef = useRef(null);

  // Fetch live users and build dynamic search index & notifications on load
  useEffect(() => {
    let cancelled = false;

    async function fetchLiveTopbarData() {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const response = await fetch(`${API_BASE_URL}/api/admin/users`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          }
        });

        const result = await response.json();
        if (cancelled) return;

        if (response.ok) {
          const usersList = result.users || result.data || [];
          
          // Map real users to quick jump search items
          const mappedSearch = usersList.map(u => ({
            type: "User",
            name: u.name,
            path: "/admin/users",
            sub: `${u.role || "User"} • ${u.status || "Active"} (${u.email})`
          }));
          setSearchableItems(mappedSearch);

          // Build dynamic recent notifications from real database registrations
          const liveNotes = usersList.slice(0, 5).map((u, idx) => ({
            id: u.id || u._id || idx + 1,
            type: "user",
            title: idx === 0 ? "New Registered Account" : "User Database Sync",
            desc: `${u.name} (${u.email}) is registered on the platform.`,
            time: u.joined || "Recent",
            unread: idx < 2
          }));

          setNotifications(liveNotes.length > 0 ? liveNotes : [
            { id: 1, type: "system", title: "Database Connected", desc: "Live MongoDB cluster synchronized.", time: "Just now", unread: false }
          ]);
        }
      } catch (err) {
        console.error("Failed to load live topbar records:", err);
      }
    }

    fetchLiveTopbarData();
    return () => {
      cancelled = true;
    };
  }, []);

  // Sync profile data updates across app
  useEffect(() => {
    const updateAdminInfo = () => {
      const current = getStoredAdmin();
      setAdminName(current.name);
      setAdminEmail(current.email);
    };

    window.addEventListener("adminProfileUpdated", updateAdminInfo);
    window.addEventListener("storage", updateAdminInfo);
    return () => {
      window.removeEventListener("adminProfileUpdated", updateAdminInfo);
      window.removeEventListener("storage", updateAdminInfo);
    };
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredSearchResults = searchQuery.trim() === "" ? [] : searchableItems.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.sub.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Keyboard shortcut ⌘K for search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login", { replace: true });
  };

  const getInitials = (name) => {
    if (!name) return "AJ";
    const parts = name.trim().split(" ");
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const unreadCount = notifications.filter(n => n.unread).length;

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  const markAsRead = (id, e) => {
    e.stopPropagation();
    setNotifications(notifications.map(n => n.id === id ? { ...n, unread: false } : n));
  };

  const deleteNotification = (id, e) => {
    e.stopPropagation();
    setNotifications(notifications.filter(n => n.id !== id));
  };

  return (
    <header className="h-16 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-6 lg:px-8 flex items-center justify-between shrink-0 sticky top-0 z-20 shadow-2xs">

      {/* Left: Functional Quick Search Bar with Live Database Directory */}
      <div className="relative w-72 hidden sm:block">
        <div className={`flex items-center gap-2 px-3.5 py-2 bg-slate-50 border rounded-xl text-xs text-slate-700 shadow-2xs transition ${isSearchFocused ? "border-primary-500 bg-white ring-4 ring-primary-500/10 shadow-sm" : "border-slate-200/80"}`}>
          <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <input 
            ref={searchRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
            placeholder="Search live users..."
            className="w-full bg-transparent outline-none text-slate-800 placeholder-slate-400 font-medium"
          />
          <kbd className="px-1.5 py-0.5 bg-white border border-slate-200 rounded text-[10px] font-mono text-slate-500 shadow-2xs shrink-0">⌘K</kbd>
        </div>

        {/* Live Search Results Dropdown */}
        {isSearchFocused && searchQuery.trim() !== "" && (
          <div className="absolute left-0 mt-2 w-96 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 z-50">
            <div className="px-4 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 flex items-center justify-between">
              <span>Database Directory ({filteredSearchResults.length})</span>
            </div>
            <div className="max-h-64 overflow-y-auto divide-y divide-slate-100">
              {filteredSearchResults.length === 0 ? (
                <div className="px-4 py-6 text-center text-xs text-slate-500 font-medium">
                  No database records found for "{searchQuery}"
                </div>
              ) : (
                filteredSearchResults.map((item, idx) => (
                  <div 
                    key={idx}
                    onClick={() => {
                      navigate(item.path);
                      setSearchQuery("");
                    }}
                    className="px-4 py-2.5 hover:bg-primary-50/60 transition cursor-pointer flex items-center justify-between group"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900 group-hover:text-primary-600 transition">{item.name}</span>
                        <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-slate-100 text-slate-600">{item.type}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 font-medium mt-0.5 truncate max-w-[260px]">{item.sub}</p>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-primary-600 transition -translate-x-1 group-hover:translate-x-0" />
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      <div className="flex sm:hidden items-center gap-2">
        <h1 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
          {navItems.find((i) => location.pathname.includes(i.path))?.label || "Admin Panel"}
        </h1>
      </div>

      {/* Right side items */}
      <div className="flex items-center gap-4">
        {/* Live Sync Status */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-emerald-50/80 border border-emerald-200/60 rounded-full text-emerald-700 text-[11px] font-semibold">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Live Database Sync</span>
        </div>

        <div className="hidden md:block h-5 w-px bg-slate-200" />

        {/* Live Notification Dropdown */}
        <div className="relative" ref={notificationRef}>
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 transition cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary-500 ring-2 ring-white animate-pulse" />
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 bg-white border border-slate-200 rounded-3xl shadow-xl p-4 z-50">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 mb-2">
                <span className="text-xs font-bold text-slate-900">Notifications ({unreadCount} unread)</span>
                {unreadCount > 0 && (
                  <button onClick={markAllAsRead} className="text-[10px] font-semibold text-primary-600 hover:underline cursor-pointer">
                    Mark all read
                  </button>
                )}
              </div>
              <div className="space-y-2.5 max-h-72 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="py-6 text-center text-xs text-slate-400 font-medium">
                    No recent database notifications
                  </div>
                ) : (
                  notifications.map((n) => (
                    <div key={n.id} className={`p-3 rounded-2xl border transition relative group ${n.unread ? 'bg-primary-50/50 border-primary-200/60' : 'bg-slate-50/50 border-slate-100'}`}>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          {n.unread && <span className="w-2 h-2 rounded-full bg-primary-500 shrink-0" />}
                          <p className="text-xs font-bold text-slate-900">{n.title}</p>
                        </div>
                        <span className="text-[10px] text-slate-400 font-medium shrink-0">{n.time}</span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1">{n.desc}</p>
                      
                      <div className="flex items-center justify-end gap-2 mt-2 pt-2 border-t border-slate-200/40">
                        {n.unread ? (
                          <button 
                            onClick={(e) => markAsRead(n.id, e)}
                            title="Mark as read"
                            className="text-[10px] font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 cursor-pointer bg-emerald-50 px-2 py-1 rounded-md border border-emerald-200 shadow-2xs"
                          >
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span>Mark as Read</span>
                          </button>
                        ) : (
                          <span className="text-[10px] font-bold text-slate-400 px-2 py-0.5">Read</span>
                        )}
                        <button 
                          onClick={(e) => deleteNotification(n.id, e)}
                          title="Delete notification"
                          className="text-[10px] font-bold text-red-500 hover:text-red-700 flex items-center gap-1 cursor-pointer bg-white px-2 py-1 rounded-md border border-red-100 shadow-2xs"
                        >
                          <Trash2 className="w-3 h-3 text-red-500" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Professional Profile Card Dropdown */}
        <div className="relative" ref={profileMenuRef}>
          <div 
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2.5 pl-1 cursor-pointer select-none p-1.5 rounded-2xl hover:bg-slate-100/80 transition"
          >
            <div className="relative">
              <div className="w-8 h-8 rounded-full bg-primary-50 text-primary-600 font-bold flex items-center justify-center text-xs border border-primary-200 shadow-2xs">
                {getInitials(adminName)}
              </div>
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
            </div>
            <div className="hidden lg:block text-left">
              <p className="text-xs font-bold text-slate-900 leading-tight">{adminName}</p>
            </div>
          </div>

          {showProfileMenu && (
            <div className="absolute right-0 mt-3 w-64 bg-white border border-slate-200 rounded-3xl shadow-2xl p-3 z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="px-3 py-3 border-b border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-600 font-extrabold flex items-center justify-center text-sm border border-primary-200 shrink-0">
                  {getInitials(adminName)}
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs font-bold text-slate-900 truncate">{adminName}</p>
                  <p className="text-[11px] text-slate-500 truncate">{adminEmail}</p>
                  <div className="flex items-center gap-1 mt-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md w-fit">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Verified Admin</span>
                  </div>
                </div>
              </div>

              <div className="py-2 space-y-1">
                <button 
                  onClick={() => { setShowProfileMenu(false); navigate("/admin/profile"); }}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-primary-50 hover:text-primary-600 transition flex items-center gap-2 cursor-pointer"
                >
                  <UserCog className="w-4 h-4 text-slate-400" />
                  <span>Admin Profile Settings</span>
                </button>
              </div>

              <div className="pt-2 border-t border-slate-100 flex justify-center">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="h-8 gap-2 px-3.5 rounded-xl border-red-200 bg-red-50/80 text-xs font-semibold text-red-600 shadow-2xs hover:bg-red-600 hover:text-white hover:border-red-600 hover:shadow-md hover:shadow-red-500/25 transition-all cursor-pointer group"
                >
                  <LogOut className="w-3.5 h-3.5 shrink-0 text-red-500 group-hover:text-white transition-transform group-hover:scale-105" />
                  <span>Logout</span>
                </Button>
              </div>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}