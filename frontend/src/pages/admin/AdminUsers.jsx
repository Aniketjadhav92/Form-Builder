import React, { useState, useEffect } from "react";
import { Search, MoreVertical, Users as UsersIcon, UserCheck, UserX, Crown, RotateCw, AlertCircle } from "lucide-react";
import { api } from "@/lib/api";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [tierFilter, setTierFilter] = useState("all");
  const [updatingId, setUpdatingId] = useState(null);

  // Fetch real users from MongoDB
  const fetchUsers = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await api.admin.listUsers();
      setUsers(data?.users || data || []);
    } catch (err) {
      setError(err.message || "Failed to load users from database.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Toggle user status (Active <-> Suspended) in MongoDB
  const toggleStatus = async (user) => {
    const newStatus = user.status === "Active" ? "Suspended" : "Active";
    setUpdatingId(user.id);
    try {
      await api.admin.updateUserStatus(user.id, newStatus);
      setUsers((prev) =>
        prev.map((u) => (u.id === user.id ? { ...u, status: newStatus } : u))
      );
    } catch (err) {
      alert("Could not update status: " + err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  // Filters
  const filteredUsers = users.filter((user) => {
    const name = user.name || "";
    const email = user.email || "";
    const matchesSearch =
      name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === "all" || (user.status || "Active").toLowerCase() === activeTab;
    const matchesTier = tierFilter === "all" || (user.role || "Free").toLowerCase() === tierFilter.toLowerCase();
    return matchesSearch && matchesTab && matchesTier;
  });

  // Dynamic Metrics calculated from real MongoDB data
  const totalUsersCount = users.length;
  const activeUsersCount = users.filter((u) => (u.status || "Active") === "Active").length;
  const suspendedUsersCount = users.filter((u) => u.status === "Suspended").length;
  const paidTiersCount = users.filter((u) => u.role === "Pro" || u.role === "Enterprise").length;

  return (
    <div className="space-y-6 pb-12">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Users Management</h2>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">
            Monitor and manage registered platform accounts from MongoDB.
          </p>
        </div>
        <button
          onClick={fetchUsers}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 text-slate-700 text-xs font-semibold rounded-xl hover:bg-slate-50 shadow-2xs transition cursor-pointer"
        >
          <RotateCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Metric Cards Row (Real MongoDB stats) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white/85 backdrop-blur-xl p-5 rounded-2xl border border-slate-200/50 shadow-xs flex flex-col justify-between transition-all duration-300 hover:border-primary-400 hover:shadow-lg hover:shadow-primary-500/10 group cursor-pointer">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider group-hover:text-primary-600 transition">
              Total Users
            </span>
            <div className="p-2 rounded-xl bg-primary-50 text-primary-600 transition-all duration-300 group-hover:bg-primary-600 group-hover:text-white shadow-2xs">
              <UsersIcon className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-slate-900 tracking-tight">{totalUsersCount}</span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-50 text-emerald-600 border border-emerald-200/50">
              Live in DB
            </span>
          </div>
        </div>

        <div className="bg-white/85 backdrop-blur-xl p-5 rounded-2xl border border-slate-200/50 shadow-xs flex flex-col justify-between transition-all duration-300 hover:border-primary-400 hover:shadow-lg hover:shadow-primary-500/10 group cursor-pointer">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider group-hover:text-primary-600 transition">
              Active Users
            </span>
            <div className="p-2 rounded-xl bg-primary-50 text-primary-600 transition-all duration-300 group-hover:bg-primary-600 group-hover:text-white shadow-2xs">
              <UserCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-slate-900 tracking-tight">{activeUsersCount}</span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-50 text-emerald-600 border border-emerald-200/50">
              Good standing
            </span>
          </div>
        </div>

        <div className="bg-white/85 backdrop-blur-xl p-5 rounded-2xl border border-slate-200/50 shadow-xs flex flex-col justify-between transition-all duration-300 hover:border-primary-400 hover:shadow-lg hover:shadow-primary-500/10 group cursor-pointer">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider group-hover:text-primary-600 transition">
              Suspended
            </span>
            <div className="p-2 rounded-xl bg-primary-50 text-primary-600 transition-all duration-300 group-hover:bg-primary-600 group-hover:text-white shadow-2xs">
              <UserX className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-slate-900 tracking-tight">{suspendedUsersCount}</span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-red-50 text-red-600 border border-red-200/50">
              Blocked
            </span>
          </div>
        </div>

        <div className="bg-white/85 backdrop-blur-xl p-5 rounded-2xl border border-slate-200/50 shadow-xs flex flex-col justify-between transition-all duration-300 hover:border-primary-400 hover:shadow-lg hover:shadow-primary-500/10 group cursor-pointer">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider group-hover:text-primary-600 transition">
              Paid Tiers
            </span>
            <div className="p-2 rounded-xl bg-primary-50 text-primary-600 transition-all duration-300 group-hover:bg-primary-600 group-hover:text-white shadow-2xs">
              <Crown className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-slate-900 tracking-tight">{paidTiersCount}</span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-primary-50 text-primary-600 border border-primary-200/50">
              Pro & Enterprise
            </span>
          </div>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 pt-1">
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200/80 rounded-xl text-xs outline-none focus:border-primary-500 transition shadow-2xs"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center bg-slate-100/80 p-1 rounded-xl border border-slate-200/60 text-xs font-semibold">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                activeTab === "all" ? "bg-slate-900 text-white shadow-2xs" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              All ({users.length})
            </button>
            <button
              onClick={() => setActiveTab("active")}
              className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                activeTab === "active" ? "bg-slate-900 text-white shadow-2xs" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Active ({activeUsersCount})
            </button>
            <button
              onClick={() => setActiveTab("suspended")}
              className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                activeTab === "suspended" ? "bg-slate-900 text-white shadow-2xs" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Suspended ({suspendedUsersCount})
            </button>
          </div>

          <select
            value={tierFilter}
            onChange={(e) => setTierFilter(e.target.value)}
            className="px-3.5 py-2 bg-white border border-slate-200/80 rounded-xl text-xs font-semibold text-slate-700 outline-none focus:border-primary-500 transition shadow-2xs cursor-pointer"
          >
            <option value="all">All Tiers</option>
            <option value="Free">Free</option>
            <option value="Pro">Pro</option>
            <option value="Enterprise">Enterprise</option>
          </select>
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white/85 backdrop-blur-xl border border-slate-200/50 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200/80 bg-slate-50/60 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-5">User</th>
                <th className="py-3.5 px-5">Plan Tier</th>
                <th className="py-3.5 px-5">Auth Provider</th>
                <th className="py-3.5 px-5">Status</th>
                <th className="py-3.5 px-5">Joined Date</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {loading ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-400 font-medium">
                    <div className="flex items-center justify-center gap-2">
                      <RotateCw className="w-4 h-4 animate-spin text-primary-600" />
                      <span>Loading real users from database...</span>
                    </div>
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-400 font-medium">
                    No users found matching your filters.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-primary-50/20 transition-all duration-150 group">
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-primary-50 text-primary-600 font-extrabold flex items-center justify-center text-xs shrink-0 border border-primary-200/60 shadow-2xs group-hover:bg-primary-600 group-hover:text-white transition-all duration-300">
                          {(user.name || "U").charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 group-hover:text-primary-600 transition flex items-center gap-1.5">
                            <span>{user.name || "Unnamed User"}</span>
                            {user.systemRole === "admin" && (
                              <span className="px-1.5 py-0.2 bg-amber-100 text-amber-800 text-[9px] font-extrabold rounded-md uppercase">
                                Admin
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-slate-400 font-mono">{user.email}</div>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-5">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-semibold ${
                          user.role === "Enterprise"
                            ? "bg-purple-50 text-purple-700 border border-purple-200/60"
                            : user.role === "Pro"
                            ? "bg-primary-50 text-primary-700 border border-primary-200/60"
                            : "bg-slate-100 text-slate-700 border border-slate-200/60"
                        }`}
                      >
                        {user.role || "Free"}
                      </span>
                    </td>

                    <td className="py-4 px-5">
                      <span className="capitalize font-medium text-slate-600 text-[11px]">
                        {user.authProvider === "google" ? "Google SSO" : "Email & Password"}
                      </span>
                    </td>

                    <td className="py-4 px-5">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-semibold ${
                          user.status === "Active"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200/60"
                            : "bg-red-50 text-red-700 border border-red-200/60"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            user.status === "Active" ? "bg-emerald-500" : "bg-red-500"
                          }`}
                        />
                        {user.status || "Active"}
                      </span>
                    </td>

                    <td className="py-4 px-5 text-slate-500 font-medium">
                      {user.joined || "Recent"}
                    </td>

                    <td className="py-4 px-5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          disabled={updatingId === user.id}
                          onClick={() => toggleStatus(user)}
                          className={`px-3 py-1.5 rounded-xl text-[11px] font-semibold transition cursor-pointer border shadow-2xs disabled:opacity-50 ${
                            user.status === "Active"
                              ? "text-red-600 border-red-200 hover:bg-red-50"
                              : "text-emerald-600 border-emerald-200 hover:bg-emerald-50"
                          }`}
                        >
                          {updatingId === user.id
                            ? "Updating..."
                            : user.status === "Active"
                            ? "Suspend"
                            : "Activate"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span className="font-medium">
            Showing {filteredUsers.length} of {users.length} live users
          </span>
        </div>
      </div>
    </div>
  );
}