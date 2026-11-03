import React, { useState, useEffect, useMemo } from "react";
import { api } from "@/lib/api";
import {
  DollarSign,
  Users,
  Layers,
  Plus,
  Edit3,
  Download,
  ArrowUpRight,
  Search,
  MoreHorizontal,
  MoreVertical,
  X,
  Zap,
  Sparkles,
  Database,
  Trash2,
  Copy,
  Star,
  Clock,
  ArrowRight,
  ShieldCheck,
  HardDrive,
  FileText,
  Globe,
  ChevronDown,
  Info,
  CheckCircle2,
  Check,
  ExternalLink,
  AlertCircle,
  Filter,
  Grid,
  List,
  Sliders,
  ShieldAlert,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

const normalizePackage = (plan) => ({
  ...plan,
  id: plan.id || plan._id || `pkg_${plan.key}`,
  key: plan.key,
  name: plan.name,
  status: String(plan.status || "active").toLowerCase() === "active" ? "Active" : "Inactive",
  priceMonthly: `₹${Number(plan.priceMonthly || 0).toLocaleString("en-IN")}`,
  priceAnnual: `₹${Number(plan.priceAnnual || 0).toLocaleString("en-IN")}`,
  priceNum: Number(plan.priceMonthly || 0),
  annualOriginalPrice: `₹${Number(plan.priceMonthly || 0).toLocaleString("en-IN")}`,
  responsesLimit: Number(plan.responsesLimit || 0) === 0 ? "Unlimited" : String(plan.responsesLimit),
  responsesLimitNum: Number(plan.responsesLimit || 0),
  storageLimit: `${plan.storageLimitMb || 0} MB`,
  features: Array.isArray(plan.features) ? plan.features : [],
  activeUsers: "0 Active",
  ctaText: plan.key === "free" ? "Get Started Free" : "Choose Plan"
});

const normalizeSubscriber = (item) => ({
  ...item,
  id: item._id || item.id,
  workspace: item.userId?.name || item.workspace || "Workspace",
  owner: item.userId?.name || item.owner || "User",
  email: item.userId?.email || item.email || "",
  plan: item.planKey || item.plan || "Free",
  billingCycle: item.billingCycle === "annual" ? "Annual" : "Monthly",
  amount: item.amount || "₹0",
  period: item.billingCycle === "annual" ? "/year" : "/month",
  responsesUsed: Number(item.responsesUsed || 0),
  responsesLimit: Number(item.responsesLimit || 10000),
  status: item.status || "Active",
  renewal: item.currentPeriodEnd ? new Date(item.currentPeriodEnd).toLocaleDateString() : "N/A",
  customDomain: item.customDomain || null,
  liveForms: Number(item.liveForms || 0),
  storage: item.storage || "50 MB"
});

export default function AdminSubscriptions() {
  const [activeView, setActiveView] = useState("packages"); // "packages" | "subscribers"
  const [billingCycle, setBillingCycle] = useState("monthly"); // "monthly" | "annual"
  const [searchTerm, setSearchTerm] = useState("");
  const [subscriberFilter, setSubscriberFilter] = useState("all");
  const [packageFilterStatus, setPackageFilterStatus] = useState("all"); // "all" | "active" | "inactive"

  const [viewMode, setViewMode] = useState("grid"); // "grid" | "table"
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  // Subscribers Pagination State (Fully dynamic based on live records)
  const [subscriberPage, setSubscriberPage] = useState(1);
  const subscribersPerPage = 8;
  const [subJumpInput, setSubJumpInput] = useState("");

  // Modals & Menus state
  const [isCreatingTier, setIsCreatingTier] = useState(false);
  const [newTierFeatures, setNewTierFeatures] = useState([
    { icon: "FileText", text: "Unlimited published forms & responses" },
    { icon: "HardDrive", text: "10 GB dedicated cloud storage" },
    { icon: "Globe", text: "Custom brand domain connection" },
    { icon: "Sparkles", text: "Remove platform branding" },
    { icon: "ShieldCheck", text: "Priority support & 99.9% uptime SLA" }
  ]);
  const [newTierFeatureInput, setNewTierFeatureInput] = useState("");

  const [editingPackage, setEditingPackage] = useState(null);
  const [modalFeatures, setModalFeatures] = useState([]);
  const [newFeatureInput, setNewFeatureInput] = useState("");
  const [activeDropdownId, setActiveDropdownId] = useState(null);
  const [inspectingSubscriber, setInspectingSubscriber] = useState(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = () => setActiveDropdownId(null);
    window.addEventListener("click", handleOutsideClick);
    return () => window.removeEventListener("click", handleOutsideClick);
  }, []);

  const [packages, setPackages] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadSubscriptionData() {
      setIsLoading(true);
      setLoadError("");
      try {
        const [plansResponse, subscriptionsResponse] = await Promise.all([
          api.admin.listPlans(),
          api.admin.listSubscriptions(),
        ]);
        if (cancelled) return;
        
        const rawPlans = plansResponse.plans || [];
        const rawSubs = subscriptionsResponse.subscriptions || [];

        const normalizedPlans = rawPlans.map(normalizePackage);
        const normalizedSubs = rawSubs.map(normalizeSubscriber);

        // Calculate real active subscriber counts per tier
        const planCounts = {};
        normalizedSubs.forEach(sub => {
          const pKey = (sub.plan || "").toLowerCase();
          planCounts[pKey] = (planCounts[pKey] || 0) + 1;
        });

        const plansWithCounts = normalizedPlans.map(pkg => ({
          ...pkg,
          activeUsers: `${planCounts[pkg.key?.toLowerCase()] || 0} Active`
        }));

        setPackages(plansWithCounts);
        setSubscribers(normalizedSubs);
      } catch (error) {
        if (!cancelled) setLoadError(error.message || "Could not load subscription data.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    loadSubscriptionData();
    return () => {
      cancelled = true;
    };
  }, []);

  // Compute live dynamic metrics from actual database records
  const liveMetrics = useMemo(() => {
    const totalSubscribers = subscribers.length;
    const activeSubscribers = subscribers.filter(s => s.status === "Active");
    
    // Calculate real MRR based on active subscriber plans and billing cycles
    const totalMrr = activeSubscribers.reduce((acc, sub) => {
      const pkg = packages.find(p => p.key?.toLowerCase() === sub.plan?.toLowerCase() || p.name?.toLowerCase() === sub.plan?.toLowerCase());
      if (!pkg) return acc;
      const monthlyVal = sub.billingCycle === "Annual" ? pkg.priceNum * 0.8 : pkg.priceNum;
      return acc + monthlyVal;
    }, 0);

    const totalResponsesProcessed = subscribers.reduce((acc, sub) => acc + (sub.responsesUsed || 0), 0);

    // Find top revenue driver tier
    const planRevenueMap = {};
    activeSubscribers.forEach(sub => {
      const pKey = sub.plan || "Free";
      planRevenueMap[pKey] = (planRevenueMap[pKey] || 0) + 1;
    });
    let topPlanName = "Standard";
    let maxCount = -1;
    Object.entries(planRevenueMap).forEach(([name, count]) => {
      if (count > maxCount) {
        maxCount = count;
        topPlanName = name;
      }
    });

    return {
      mrr: `₹${totalMrr.toLocaleString("en-IN")}`,
      workspacesCount: totalSubscribers,
      responsesProcessed: totalResponsesProcessed > 100000 ? `${(totalResponsesProcessed / 100000).toFixed(1)}L / mo` : `${totalResponsesProcessed.toLocaleString("en-IN")} / mo`,
      topDriver: topPlanName.charAt(0).toUpperCase() + topPlanName.slice(1)
    };
  }, [subscribers, packages]);

  // Feature Icon Renderer
  const renderFeatureIcon = (iconName) => {
    switch (iconName) {
      case "FileText":
        return <FileText className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />;
      case "Database":
        return <Database className="w-3.5 h-3.5 text-primary-500 shrink-0 mt-0.5" />;
      case "HardDrive":
        return <HardDrive className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />;
      case "Sparkles":
        return <Sparkles className="w-3.5 h-3.5 text-purple-500 shrink-0 mt-0.5" />;
      case "Globe":
        return <Globe className="w-3.5 h-3.5 text-sky-500 shrink-0 mt-0.5" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />;
      case "ShieldAlert":
        return <ShieldAlert className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />;
      case "Users":
        return <Users className="w-3.5 h-3.5 text-indigo-500 shrink-0 mt-0.5" />;
      case "Zap":
        return <Zap className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />;
      case "Clock":
        return <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />;
      case "Sliders":
        return <Sliders className="w-3.5 h-3.5 text-primary-500 shrink-0 mt-0.5" />;
      case "Download":
        return <Download className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />;
      default:
        return <CheckCircle2 className="w-3.5 h-3.5 text-primary-500 shrink-0 mt-0.5" />;
    }
  };

  const handleOpenEdit = (pkg) => {
    setEditingPackage({ ...pkg });
    setModalFeatures([...pkg.features]);
    setNewFeatureInput("");
  };

  const handleAddFeature = (e) => {
    e.preventDefault();
    if (!newFeatureInput.trim()) return;
    setModalFeatures([...modalFeatures, { icon: "CheckCircle2", text: newFeatureInput.trim() }]);
    setNewFeatureInput("");
  };

  const handleRemoveFeature = (indexToRemove) => {
    setModalFeatures(modalFeatures.filter((_, idx) => idx !== indexToRemove));
  };

  const handleAddNewTierFeature = (e) => {
    e.preventDefault();
    if (!newTierFeatureInput.trim()) return;
    setNewTierFeatures([...newTierFeatures, { icon: "CheckCircle2", text: newTierFeatureInput.trim() }]);
    setNewTierFeatureInput("");
  };

  const handleRemoveNewTierFeature = (indexToRemove) => {
    setNewTierFeatures(newTierFeatures.filter((_, idx) => idx !== indexToRemove));
  };

  const planPayload = (data, features) => ({
    key: data.key || data.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    name: data.name,
    tagline: data.tagline || "",
    priceMonthly: Number(String(data.priceMonthly || 0).replace(/[^0-9.]/g, "")) || 0,
    priceAnnual: Number(String(data.priceAnnual || 0).replace(/[^0-9.]/g, "")) || 0,
    responsesLimit: String(data.responsesLimit || "0").toLowerCase() === "unlimited" ? 0 : Number(String(data.responsesLimit || 0).replace(/[^0-9]/g, "")) || 0,
    storageLimitMb: Number(String(data.storageLimit || "0").replace(/[^0-9]/g, "")) || 0,
    features,
    isPopular: Boolean(data.isPopular),
    status: String(data.status || "Active").toLowerCase() === "active" ? "active" : "inactive"
  });

  const handleCreateNewTierSubmit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    try {
      const response = await api.admin.savePlan(data.key || data.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"), planPayload(data, newTierFeatures));
      setPackages((prev) => [...prev, normalizePackage(response.plan)]);
      setIsCreatingTier(false);
    } catch (error) {
      alert(error.message || "Could not create plan.");
    }
  };

  const handleSavePackage = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    try {
      const response = await api.admin.savePlan(editingPackage.key || editingPackage.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"), planPayload(data, modalFeatures));
      setPackages((prev) => prev.map((pkg) => pkg.id === editingPackage.id ? normalizePackage(response.plan) : pkg));
      setEditingPackage(null);
    } catch (error) {
      alert(error.message || "Could not save plan.");
    }
  };

  const handleTogglePopular = async (id, e) => {
    e.stopPropagation();
    const pkg = packages.find((item) => item.id === id);
    if (!pkg) return;
    try {
      const response = await api.admin.savePlan(pkg.key, { ...pkg, isPopular: !pkg.isPopular });
      setPackages((prev) => prev.map((item) => item.id === id ? normalizePackage(response.plan) : item));
      setActiveDropdownId(null);
    } catch (error) { alert(error.message); }
  };

  const handleToggleStatus = async (id, e) => {
    e.stopPropagation();
    const pkg = packages.find((item) => item.id === id);
    if (!pkg) return;
    try {
      const response = await api.admin.savePlan(pkg.key, { ...pkg, status: pkg.status === "Active" ? "inactive" : "active" });
      setPackages((prev) => prev.map((item) => item.id === id ? normalizePackage(response.plan) : item));
      setActiveDropdownId(null);
    } catch (error) { alert(error.message); }
  };

  const handleDuplicatePackage = async (pkg, e) => {
    e.stopPropagation();
    try {
      const key = `${pkg.key}-copy-${Date.now()}`;
      const response = await api.admin.savePlan(key, { ...pkg, key, name: `${pkg.name} (Copy)`, isPopular: false });
      setPackages((prev) => [...prev, normalizePackage(response.plan)]);
      setActiveDropdownId(null);
    } catch (error) { alert(error.message); }
  };

  const handleDeletePackage = async (id, e) => {
    e.stopPropagation();
    const pkg = packages.find((item) => item.id === id);
    if (!pkg || packages.length <= 1) return alert("At least one subscription tier must be configured.");
    try {
      await api.admin.deletePlan(pkg.key);
      setPackages((prev) => prev.filter((item) => item.id !== id));
      setActiveDropdownId(null);
    } catch (error) { alert(error.message); }
  };

  const filteredPackages = packages.filter((pkg) => {
    if (packageFilterStatus === "active") return pkg.status === "Active";
    if (packageFilterStatus === "inactive") return pkg.status === "Inactive";
    return true;
  });

  // Pagination for Packages
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentPackages = filteredPackages.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredPackages.length / itemsPerPage);

  // Filter Subscribers
  const filteredSubscribers = subscribers.filter((sub) => {
    const matchesSearch =
      sub.workspace.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.plan.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter =
      subscriberFilter === "all" ||
      (subscriberFilter === "active" && sub.status === "Active") ||
      (subscriberFilter === "near_limit" && sub.status === "Near Limit") ||
      (subscriberFilter === "past_due" && sub.status === "Past Due");

    return matchesSearch && matchesFilter;
  });

  // Fully dynamic pagination based on real filtered subscribers count
  const totalSubPages = Math.max(1, Math.ceil(filteredSubscribers.length / subscribersPerPage));
  const subIndexOfLast = subscriberPage * subscribersPerPage;
  const subIndexOfFirst = subIndexOfLast - subscribersPerPage;
  const currentSubscribers = filteredSubscribers.slice(subIndexOfFirst, subIndexOfLast);

  const getPaginationPages = (current, total) => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];
    let l;

    for (let i = 1; i <= total; i++) {
      if (i === 1 || i === total || (i >= current - delta && i <= current + delta)) {
        range.push(i);
      }
    }

    for (let i of range) {
      if (l) {
        if (i - l === 2) {
          rangeWithDots.push(l + 1);
        } else if (i - l !== 1) {
          rangeWithDots.push("...");
        }
      }
      rangeWithDots.push(i);
      l = i;
    }
    return rangeWithDots;
  };

  const handleSubJump = (e) => {
    e.preventDefault();
    const pNum = parseInt(subJumpInput, 10);
    if (pNum >= 1 && pNum <= totalSubPages) {
      setSubscriberPage(pNum);
      setSubJumpInput("");
    } else {
      alert(`Please enter a valid page number between 1 and ${totalSubPages}`);
    }
  };

  const subPagesArray = getPaginationPages(subscriberPage, totalSubPages);

  return (
    <div className="w-full space-y-6 pb-14 text-slate-800">
      {loadError && (
        <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <div>
            <p className="font-semibold">Subscription data could not be loaded.</p>
            <p className="mt-0.5">{loadError}</p>
          </div>
        </div>
      )}
      {isLoading && (
        <div className="flex items-center gap-2 rounded-xl border border-primary-100 bg-primary-50/60 px-4 py-3 text-xs font-medium text-primary-700">
          <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-primary-200 border-t-primary-600" />
          Loading plans and subscriber data from the database...
        </div>
      )}
      {/* Header & Page Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200/80 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Subscription & Plan Management
            </h1>
            <span className="px-2.5 py-0.5 text-[10px] font-semibold bg-primary-100 text-primary-700 rounded-full border border-primary-200">
              Live Database
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Configure public pricing cards, monthly submission quotas, and inspect workspace subscriber revenue.
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200 shrink-0">
          <button
            onClick={() => setActiveView("packages")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
              activeView === "packages"
                ? "bg-white text-slate-900 shadow-2xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-primary-600" />
            <span>Pricing Packages</span>
            <span className="ml-0.5 px-1.5 py-0.2 bg-slate-200/70 text-slate-700 rounded-md text-[10px]">
              {packages.length}
            </span>
          </button>

          <button
            onClick={() => setActiveView("subscribers")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
              activeView === "subscribers"
                ? "bg-white text-slate-900 shadow-2xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Users className="w-3.5 h-3.5 text-primary-600" />
            <span>Subscribed Users</span>
            <span className="ml-0.5 px-1.5 py-0.2 bg-slate-200/70 text-slate-700 rounded-md text-[10px]">
              {subscribers.length}
            </span>
          </button>
        </div>
      </div>

      {/* Top 4 Live Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Calculated MRR</span>
            <DollarSign className="w-4 h-4 text-primary-600" />
          </div>
          <div className="mt-2.5 flex items-baseline justify-between">
            <h3 className="text-xl font-bold font-mono text-slate-900">{liveMetrics.mrr}</h3>
            <span className="text-[11px] font-semibold text-emerald-600">Live DB</span>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Total Workspaces</span>
            <Users className="w-4 h-4 text-primary-600" />
          </div>
          <div className="mt-2.5 flex items-baseline justify-between">
            <h3 className="text-xl font-bold text-slate-900">{liveMetrics.workspacesCount} Workspaces</h3>
            <span className="text-[11px] font-semibold text-emerald-600">Live DB</span>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Responses Processed</span>
            <Database className="w-4 h-4 text-primary-600" />
          </div>
          <div className="mt-2.5 flex items-baseline justify-between">
            <h3 className="text-xl font-bold font-mono text-slate-900">{liveMetrics.responsesProcessed}</h3>
            <span className="text-[11px] font-semibold text-emerald-600">Live DB</span>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Top Revenue Driver</span>
            <Sparkles className="w-4 h-4 text-primary-600" />
          </div>
          <div className="mt-2.5 flex items-baseline justify-between">
            <h3 className="text-xl font-bold text-slate-900">{liveMetrics.topDriver}</h3>
            <span className="text-[11px] font-semibold text-primary-600">Active Tier</span>
          </div>
        </div>
      </div>

      {/* VIEW 1: PRICING PACKAGES */}
      {activeView === "packages" && (
        <div className="space-y-5">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-slate-200/90 shadow-2xs">
            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-700">Billing:</span>
                <div className="inline-flex items-center p-0.5 bg-slate-100 rounded-lg border border-slate-200">
                  <button
                    onClick={() => setBillingCycle("monthly")}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer ${
                      billingCycle === "monthly" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-500"
                    }`}
                  >
                    Monthly
                  </button>
                  <button
                    onClick={() => setBillingCycle("annual")}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                      billingCycle === "annual" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-500"
                    }`}
                  >
                    <span>Annual</span>
                    <span className="text-[10px] text-emerald-700 bg-emerald-100 px-1 rounded font-bold">
                      Save 20%
                    </span>
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                {[
                  { key: "all", label: "All Tiers", count: packages.length },
                  { key: "active", label: "Active", count: packages.filter((p) => p.status === "Active").length },
                  { key: "inactive", label: "Inactive", count: packages.filter((p) => p.status === "Inactive").length },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => {
                      setPackageFilterStatus(tab.key);
                      setCurrentPage(1);
                    }}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold transition cursor-pointer flex items-center gap-1 ${
                      packageFilterStatus === tab.key ? "bg-white text-primary-600 shadow-2xs" : "text-slate-600"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-200 text-slate-700 font-mono">
                      {tab.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2.5 w-full lg:w-auto justify-end">
              <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    viewMode === "grid" ? "bg-white text-primary-600 shadow-2xs" : "text-slate-500"
                  }`}
                  title="Grid View (Square cards)"
                >
                  <Grid className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setViewMode("table")}
                  className={`p-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    viewMode === "table" ? "bg-white text-primary-600 shadow-2xs" : "text-slate-500"
                  }`}
                  title="Table View"
                >
                  <List className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                onClick={() => {
                  setNewTierFeatures([
                    { icon: "FileText", text: "Unlimited published forms & responses" },
                    { icon: "HardDrive", text: "10 GB dedicated cloud storage" },
                    { icon: "Globe", text: "Custom brand domain connection" },
                    { icon: "Sparkles", text: "Remove platform branding" },
                    { icon: "ShieldCheck", text: "Priority support & 99.9% uptime SLA" }
                  ]);
                  setNewTierFeatureInput("");
                  setIsCreatingTier(true);
                }}
                className="px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-xl text-xs font-bold transition shadow-xs flex items-center justify-center gap-1.5 cursor-pointer active:scale-98"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Create New Tier</span>
              </button>
            </div>
          </div>

          {/* GRID CARDS */}
          {viewMode === "grid" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
              {currentPackages.length === 0 ? (
                <div className="col-span-full py-16 bg-white rounded-2xl border border-slate-200 text-center text-xs text-slate-400">
                  No pricing packages match the selected status filter.
                </div>
              ) : (
                currentPackages.map((pkg) => {
                  const activePrice = billingCycle === "monthly" ? pkg.priceMonthly : pkg.priceAnnual;
                  const isActiveTier = pkg.status === "Active";

                  return (
                    <div
                      key={pkg.id}
                      onClick={() => handleOpenEdit(pkg)}
                      className={`aspect-square bg-white rounded-2xl p-5 transition-all duration-200 relative group cursor-pointer border flex flex-col justify-between overflow-hidden ${
                        pkg.isPopular
                          ? "border-primary-500 shadow-[0_4px_16px_-2px_rgba(26,64,230,0.12)] hover:border-primary-600 hover:shadow-xl hover:shadow-primary-500/15 hover:-translate-y-0.5"
                          : "border-slate-200/90 shadow-2xs hover:border-primary-400 hover:shadow-md hover:shadow-primary-500/10 hover:-translate-y-0.5"
                      }`}
                    >
                      {pkg.isPopular && (
                        <div className="absolute top-0 left-0 right-0 h-1.5 bg-primary-500" />
                      )}

                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <div className={`w-8 h-8 rounded-xl flex items-center justify-center border transition ${
                            pkg.isPopular 
                              ? "bg-primary-500 text-white border-primary-500" 
                              : "bg-primary-50 text-primary-600 border-primary-100 group-hover:bg-primary-600 group-hover:text-white"
                          }`}>
                            {pkg.name === "Pro" ? (
                              <Zap className="w-4 h-4 fill-current" />
                            ) : (
                              <Layers className="w-4 h-4" />
                            )}
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span
                                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                  isActiveTier
                                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                    : "bg-amber-50 text-amber-700 border border-amber-200"
                                }`}
                              >
                                <span className={`w-1.5 h-1.5 rounded-full ${isActiveTier ? "bg-emerald-500" : "bg-amber-500"}`} />
                                {pkg.status}
                              </span>

                              {pkg.isPopular && (
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary-100 text-primary-700 border border-primary-200 flex items-center gap-1">
                                  <Star className="w-2.5 h-2.5 fill-primary-600 text-primary-600" />
                                  <span>Most Popular</span>
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="relative">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveDropdownId(activeDropdownId === pkg.id ? null : pkg.id);
                            }}
                            className="w-7 h-7 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer flex items-center justify-center border border-slate-200 bg-white shadow-2xs"
                          >
                            <MoreVertical className="w-4 h-4" />
                          </button>

                          {activeDropdownId === pkg.id && (
                            <div
                              onClick={(e) => e.stopPropagation()}
                              className="absolute right-0 top-8 w-44 bg-white rounded-xl shadow-xl border border-slate-200 p-1 z-30 text-left animate-in fade-in"
                            >
                              <button
                                onClick={() => {
                                  handleOpenEdit(pkg);
                                  setActiveDropdownId(null);
                                }}
                                className="w-full px-2.5 py-1.5 text-left text-xs font-medium text-slate-700 hover:bg-primary-50 hover:text-primary-600 rounded-lg transition flex items-center gap-2 cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                                <span>Edit Parameters</span>
                              </button>
                              <button
                                onClick={(e) => handleTogglePopular(pkg.id, e)}
                                className="w-full px-2.5 py-1.5 text-left text-xs font-medium text-slate-700 hover:bg-primary-50 hover:text-primary-600 rounded-lg transition flex items-center gap-2 cursor-pointer"
                              >
                                <Star className="w-3.5 h-3.5" />
                                <span>{pkg.isPopular ? "Remove Popular" : "Set as Most Popular"}</span>
                              </button>
                              <button
                                onClick={(e) => handleToggleStatus(pkg.id, e)}
                                className="w-full px-2.5 py-1.5 text-left text-xs font-medium text-slate-700 hover:bg-primary-50 hover:text-primary-600 rounded-lg transition flex items-center gap-2 cursor-pointer"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Set to {isActiveTier ? "Inactive" : "Active"}</span>
                              </button>
                              <button
                                onClick={(e) => handleDuplicatePackage(pkg, e)}
                                className="w-full px-2.5 py-1.5 text-left text-xs font-medium text-slate-700 hover:bg-primary-50 hover:text-primary-600 rounded-lg transition flex items-center gap-2 cursor-pointer"
                              >
                                <Copy className="w-3.5 h-3.5" />
                                <span>Duplicate Tier</span>
                              </button>
                              <div className="h-px bg-slate-100 my-1" />
                              <button
                                onClick={(e) => handleDeletePackage(pkg.id, e)}
                                className="w-full px-2.5 py-1.5 text-left text-xs font-medium text-rose-600 hover:bg-rose-50 rounded-lg transition flex items-center gap-2 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Delete Package</span>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="my-auto space-y-2">
                        <div>
                          <h3 className="text-lg font-black text-slate-900 tracking-tight group-hover:text-primary-600 transition truncate flex items-center gap-1.5">
                            <span>{pkg.name}</span>
                            {pkg.name === "Pro" && (
                              <Zap className="w-3.5 h-3.5 text-primary-500 fill-primary-500" />
                            )}
                          </h3>
                          <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                            {pkg.tagline}
                          </p>
                        </div>

                        <div className="flex items-baseline gap-1 pt-1">
                          <span className="text-3xl font-black font-mono text-slate-900 tracking-tight">
                            {activePrice}
                          </span>
                          <span className="text-xs font-medium text-slate-400">
                            {pkg.priceNum === 0 ? "free" : "/month"}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <div className="p-2 rounded-xl bg-slate-50 border border-slate-100 flex flex-col justify-center">
                            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Responses</span>
                            <span className="font-mono font-bold text-slate-800 text-xs truncate">
                              {pkg.responsesLimit}
                            </span>
                          </div>
                          <div className="p-2 rounded-xl bg-slate-50 border border-slate-100 flex flex-col justify-center">
                            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Subscribers</span>
                            <span className="font-bold text-slate-800 text-xs truncate">
                              {pkg.activeUsers}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[11px] text-slate-400 font-medium">
                          {pkg.features?.length || 5} features configured
                        </span>
                        <div className="flex items-center gap-1 text-xs font-bold text-primary-600 group-hover:translate-x-0.5 transition-transform">
                          <span>Configure</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* TABLE VIEW */}
          {viewMode === "table" && (
            <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-2xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/80 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      <th className="py-3.5 px-4">Tier Name & Tagline</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4">Price ({billingCycle})</th>
                      <th className="py-3.5 px-4">Responses Quota</th>
                      <th className="py-3.5 px-4">Subscribed Workspaces</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {currentPackages.map((pkg) => {
                      const activePrice = billingCycle === "monthly" ? pkg.priceMonthly : pkg.priceAnnual;
                      const isActiveTier = pkg.status === "Active";

                      return (
                        <tr key={pkg.id} className="hover:bg-primary-50/25 transition-colors">
                          <td className="py-3.5 px-4">
                            <div className="font-bold text-slate-900 flex items-center gap-1.5">
                              <span>{pkg.name}</span>
                              {pkg.isPopular && (
                                <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-primary-100 text-primary-700">
                                  Most Popular
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-slate-400">{pkg.tagline}</div>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${isActiveTier ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                              {pkg.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 font-mono font-bold text-slate-900">{activePrice} /mo</td>
                          <td className="py-3.5 px-4 font-mono">{pkg.responsesLimit}</td>
                          <td className="py-3.5 px-4">{pkg.activeUsers}</td>
                          <td className="py-3.5 px-4 text-right">
                            <button onClick={() => handleOpenEdit(pkg)} className="px-2.5 py-1 rounded border border-slate-200 text-xs font-bold text-slate-700 hover:bg-primary-50 hover:text-primary-600 cursor-pointer">
                              Configure
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* VIEW 2: SUBSCRIBED WORKSPACES TABLE */}
      {activeView === "subscribers" && (
        <div className="space-y-4">
          <div className="bg-white p-3 rounded-xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="relative w-full sm:w-80">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search workspace, owner, or email..."
                className="w-full pl-8.5 pr-3 py-1.5 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-primary-500 transition shadow-2xs"
              />
            </div>
            <div className="text-xs text-slate-500 font-medium">
              Total Records: <strong className="text-slate-800 font-mono">{filteredSubscribers.length}</strong>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/80 text-slate-500 font-semibold uppercase tracking-wider text-[10px]">
                  <th className="py-2.5 px-3.5">Workspace & Creator</th>
                  <th className="py-2.5 px-3.5">Subscription Plan</th>
                  <th className="py-2.5 px-3.5">Submission Consumption</th>
                  <th className="py-2.5 px-3.5">Billing Amount</th>
                  <th className="py-2.5 px-3.5">Status</th>
                  <th className="py-2.5 px-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {currentSubscribers.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="py-12 text-center text-slate-400">
                      No subscribed workspaces match your search.
                    </td>
                  </tr>
                ) : (
                  currentSubscribers.map((sub) => (
                    <tr key={sub.id} className="hover:bg-primary-50/40 transition">
                      <td className="py-3 px-3.5 font-bold text-slate-900">{sub.workspace}</td>
                      <td className="py-3 px-3.5">
                        <span className="font-semibold text-slate-900">{sub.plan}</span>
                        <span className="block text-[10px] text-slate-400">{sub.billingCycle}</span>
                      </td>
                      <td className="py-3 px-3.5 font-mono">
                        {sub.responsesUsed.toLocaleString('en-IN')} / {sub.responsesLimit === 0 ? "Unlimited" : sub.responsesLimit.toLocaleString('en-IN')}
                      </td>
                      <td className="py-3 px-3.5 font-mono font-bold text-slate-900">{sub.amount}</td>
                      <td className="py-3 px-3.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${sub.status === "Active" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                          {sub.status}
                        </span>
                      </td>
                      <td className="py-3 px-3.5 text-right">
                        <button onClick={() => setInspectingSubscriber(sub)} className="text-primary-600 font-bold hover:underline cursor-pointer">
                          Inspect
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* DYNAMIC PAGINATION FOOTER */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 pt-2 text-xs text-slate-500 bg-white p-4 rounded-xl border border-slate-200/90 shadow-2xs">
            <div>
              Showing <strong className="text-slate-800 font-mono">{filteredSubscribers.length === 0 ? 0 : subIndexOfFirst + 1}</strong> to{" "}
              <strong className="text-slate-800 font-mono">{Math.min(subIndexOfLast, filteredSubscribers.length)}</strong> of{" "}
              <strong className="text-slate-800 font-mono">{filteredSubscribers.length}</strong> workspaces ({totalSubPages} Pages)
            </div>

            {/* Ellipses Page Buttons */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setSubscriberPage((p) => Math.max(p - 1, 1))}
                disabled={subscriberPage === 1}
                className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg disabled:opacity-30 font-semibold hover:bg-slate-50 transition cursor-pointer flex items-center gap-1"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>

              {subPagesArray.map((page, idx) => {
                if (page === "...") {
                  return (
                    <span key={`dots-${idx}`} className="px-2 py-1 text-slate-400 font-bold select-none">
                      ...
                    </span>
                  );
                }

                const isActive = subscriberPage === page;
                return (
                  <button
                    key={page}
                    onClick={() => setSubscriberPage(page)}
                    className={`w-8 h-8 rounded-lg font-mono font-bold transition cursor-pointer flex items-center justify-center text-xs ${
                      isActive
                        ? "bg-primary-600 text-white shadow-xs shadow-primary-500/20"
                        : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {page}
                  </button>
                );
              })}

              <button
                onClick={() => setSubscriberPage((p) => Math.min(p + 1, totalSubPages))}
                disabled={subscriberPage === totalSubPages || totalSubPages === 0}
                className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg disabled:opacity-30 font-semibold hover:bg-slate-50 transition cursor-pointer flex items-center gap-1"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Jump-to-Page Input */}
            <form onSubmit={handleSubJump} className="flex items-center gap-1.5">
              <span className="text-slate-400 text-[11px]">Go to:</span>
              <input
                type="number"
                min="1"
                max={totalSubPages}
                value={subJumpInput}
                onChange={(e) => setSubJumpInput(e.target.value)}
                placeholder="#"
                className="w-12 px-2 py-1.5 text-center bg-white border border-slate-200 rounded-lg font-mono text-xs outline-none focus:border-primary-500 shadow-2xs"
              />
              <button
                type="submit"
                className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg transition cursor-pointer text-[11px]"
              >
                Jump
              </button>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================
          MODAL 1: CREATE NEW SUBSCRIPTION TIER
          ========================================================= */}
      {isCreatingTier && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white w-full max-w-lg max-h-[88vh] flex flex-col rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center shadow-2xs shrink-0">
                  <Plus className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-tight">
                    Create New Subscription Tier
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Define custom quotas, pricing, and features for your form builder users
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsCreatingTier(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              id="createTierForm"
              onSubmit={handleCreateNewTierSubmit}
              className="p-5 overflow-y-auto space-y-3.5 text-xs flex-1"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Plan Name <span className="text-primary-600">*</span>
                  </label>
                  <input
                    name="name"
                    type="text"
                    required
                    placeholder="e.g. Enterprise"
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 transition text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Badge / Tagline Tag
                  </label>
                  <input
                    name="offerBadge"
                    type="text"
                    placeholder="e.g. Custom Volume"
                    defaultValue="Custom Plan"
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 transition text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Tagline Description <span className="text-primary-600">*</span>
                </label>
                <input
                  name="tagline"
                  type="text"
                  required
                  placeholder="e.g. For enterprise requirements & custom limits"
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 transition text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Monthly Price <span className="text-primary-600">*</span>
                  </label>
                  <input
                    name="priceMonthly"
                    type="text"
                    required
                    defaultValue="₹9,999"
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 transition text-xs font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Annual Price (/mo) <span className="text-primary-600">*</span>
                  </label>
                  <input
                    name="priceAnnual"
                    type="text"
                    required
                    defaultValue="₹7,999"
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 transition text-xs font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Responses Quota <span className="text-primary-600">*</span>
                  </label>
                  <input
                    name="responsesLimit"
                    type="text"
                    required
                    defaultValue="Unlimited"
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 transition text-xs font-mono font-bold"
                  />
                </div>
              </div>

              <div className="bg-slate-50/70 p-3.5 rounded-xl border border-slate-200/70 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-slate-700 block text-xs">
                    Included Tier Features ({newTierFeatures.length})
                  </label>
                  <span className="text-[10px] text-slate-400">Add or remove perks</span>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newTierFeatureInput}
                    onChange={(e) => setNewTierFeatureInput(e.target.value)}
                    placeholder="Add custom feature..."
                    className="flex-1 px-3 py-1.5 bg-white border border-slate-200 rounded-lg outline-none focus:border-primary-500 text-xs shadow-2xs"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddNewTierFeature(e);
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleAddNewTierFeature}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-bold text-xs transition cursor-pointer"
                  >
                    Add
                  </button>
                </div>

                <div className="space-y-1 max-h-32 overflow-y-auto pr-1">
                  {newTierFeatures.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-[11px] text-slate-700 shadow-2xs"
                    >
                      <div className="flex items-center gap-2">
                        {renderFeatureIcon(feat.icon)}
                        <span className="font-medium">{feat.text}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveNewTierFeature(idx)}
                        className="text-slate-400 hover:text-rose-600 transition cursor-pointer p-0.5"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-0.5">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    name="isPopular"
                    type="checkbox"
                    className="rounded text-primary-600 focus:ring-primary-500 w-4 h-4 cursor-pointer"
                  />
                  <span className="font-semibold text-slate-700 text-xs">
                    Set as "Most Popular" (Applies highlight badge & border glow)
                  </span>
                </label>
              </div>
            </form>

            <div className="px-5 py-3 border-t border-slate-100 flex items-center justify-end gap-2.5 bg-slate-50/70 shrink-0">
              <button
                type="button"
                onClick={() => setIsCreatingTier(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-slate-100 transition cursor-pointer text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="createTierForm"
                className="px-5 py-2 rounded-xl bg-primary-600 hover:bg-primary-500 text-white font-bold transition shadow-sm shadow-primary-500/25 cursor-pointer text-xs active:scale-98"
              >
                Publish New Tier
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
          MODAL 2: EDIT FULL TIER PARAMETERS & FEATURES
          ========================================================= */}
      {editingPackage && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white w-full max-w-lg max-h-[88vh] flex flex-col rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center shadow-2xs shrink-0">
                  <Sliders className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-tight flex items-center gap-2">
                    <span>Manage Tier: {editingPackage.name}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${editingPackage.status === "Active" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
                      {editingPackage.status}
                    </span>
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Configure quotas, features & pricing for this subscription tier
                  </p>
                </div>
              </div>
              <button
                onClick={() => setEditingPackage(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              id="editPkgForm"
              onSubmit={handleSavePackage}
              className="p-5 overflow-y-auto space-y-3.5 text-xs flex-1"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Plan Name <span className="text-primary-600">*</span>
                  </label>
                  <input
                    name="name"
                    type="text"
                    defaultValue={editingPackage.name}
                    required
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 transition text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Badge / Tagline Tag
                  </label>
                  <input
                    name="offerBadge"
                    type="text"
                    defaultValue={editingPackage.offerBadge || "Standard Quota"}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 transition text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Tagline Description <span className="text-primary-600">*</span>
                </label>
                <input
                  name="tagline"
                  type="text"
                  defaultValue={editingPackage.tagline}
                  required
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 transition text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Monthly Price <span className="text-primary-600">*</span>
                  </label>
                  <input
                    name="priceMonthly"
                    type="text"
                    defaultValue={editingPackage.priceMonthly}
                    required
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 transition text-xs font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Annual Price (/mo) <span className="text-primary-600">*</span>
                  </label>
                  <input
                    name="priceAnnual"
                    type="text"
                    defaultValue={editingPackage.priceAnnual}
                    required
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 transition text-xs font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Responses Quota <span className="text-primary-600">*</span>
                  </label>
                  <input
                    name="responsesLimit"
                    type="text"
                    defaultValue={editingPackage.responsesLimit}
                    required
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 transition text-xs font-mono font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Status</label>
                <select
                  name="status"
                  defaultValue={editingPackage.status}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-xl outline-none focus:border-primary-500 transition text-xs bg-white cursor-pointer"
                >
                  <option value="Active">Active (Available for users)</option>
                  <option value="Inactive">Inactive (Archived / Grandfathered)</option>
                </select>
              </div>

              <div className="bg-slate-50/70 p-3.5 rounded-xl border border-slate-200/70 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-slate-700 block text-xs">
                    Included Tier Features & Entitlements ({modalFeatures.length})
                  </label>
                  <span className="text-[10px] text-slate-400">Add or remove perks</span>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newFeatureInput}
                    onChange={(e) => setNewFeatureInput(e.target.value)}
                    placeholder="Add custom feature..."
                    className="flex-1 px-3 py-1.5 bg-white border border-slate-200 rounded-lg outline-none focus:border-primary-500 text-xs shadow-2xs"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddFeature(e);
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleAddFeature}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-bold text-xs transition cursor-pointer"
                  >
                    Add
                  </button>
                </div>

                <div className="space-y-1 max-h-32 overflow-y-auto pr-1">
                  {modalFeatures.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-[11px] text-slate-700 shadow-2xs"
                    >
                      <div className="flex items-center gap-2">
                        {renderFeatureIcon(feat.icon)}
                        <span className="font-medium">{feat.text || feat}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveFeature(idx)}
                        className="text-slate-400 hover:text-rose-600 transition cursor-pointer p-0.5"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-0.5">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    name="isPopular"
                    type="checkbox"
                    defaultChecked={editingPackage.isPopular}
                    className="rounded text-primary-600 focus:ring-primary-500 w-4 h-4 cursor-pointer"
                  />
                  <span className="font-semibold text-slate-700 text-xs">
                    Mark as "Most Popular" (Applies highlight badge & border glow)
                  </span>
                </label>
              </div>
            </form>

            <div className="px-5 py-3 border-t border-slate-100 flex items-center justify-end gap-2.5 bg-slate-50/70 shrink-0">
              <button
                type="button"
                onClick={() => setEditingPackage(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-slate-100 transition cursor-pointer text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="editPkgForm"
                className="px-5 py-2 rounded-xl bg-primary-600 hover:bg-primary-500 text-white font-bold transition shadow-sm shadow-primary-500/25 cursor-pointer text-xs active:scale-98"
              >
                Save Plan Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DRAWER: SUBSCRIBER INSPECTOR SLIDE-OVER */}
      {inspectingSubscriber && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex justify-end">
          <div className="w-full max-w-md bg-white h-full shadow-2xl p-5 overflow-y-auto flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Workspace Billing Overview
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {inspectingSubscriber.id}
                  </p>
                </div>
                <button
                  onClick={() => setInspectingSubscriber(null)}
                  className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-4 space-y-3 text-xs">
                <div className="p-3 bg-primary-50/60 rounded-xl border border-primary-200/60">
                  <span className="text-slate-500 text-[10px] block">Workspace Name</span>
                  <h3 className="text-sm font-bold text-slate-900 mt-0.5">
                    {inspectingSubscriber.workspace}
                  </h3>
                  <p className="text-slate-500 text-[11px]">
                    {inspectingSubscriber.owner} ({inspectingSubscriber.email})
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="p-2.5 border border-slate-200 rounded-lg">
                    <span className="text-slate-400 text-[10px] uppercase font-semibold">Active Plan</span>
                    <p className="font-bold text-slate-900 mt-0.5">{inspectingSubscriber.plan}</p>
                  </div>
                  <div className="p-2.5 border border-slate-200 rounded-lg">
                    <span className="text-slate-400 text-[10px] uppercase font-semibold">Billing Period</span>
                    <p className="font-bold text-slate-900 mt-0.5">{inspectingSubscriber.billingCycle}</p>
                  </div>
                  <div className="p-2.5 border border-slate-200 rounded-lg">
                    <span className="text-slate-400 text-[10px] uppercase font-semibold">File Storage</span>
                    <p className="font-mono font-bold text-slate-900 mt-0.5">{inspectingSubscriber.storage}</p>
                  </div>
                  <div className="p-2.5 border border-slate-200 rounded-lg">
                    <span className="text-slate-400 text-[10px] uppercase font-semibold">Live Forms</span>
                    <p className="font-bold text-slate-900 mt-0.5">{inspectingSubscriber.liveForms} Forms</p>
                  </div>
                </div>

                <div className="p-2.5 border border-slate-200 rounded-lg">
                  <span className="text-slate-400 text-[10px] uppercase font-semibold">Custom Domain</span>
                  <p className="font-medium text-slate-800 mt-0.5">
                    {inspectingSubscriber.customDomain || "None configured (Default link)"}
                  </p>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-slate-400 text-[10px] uppercase font-semibold">Quota Utilization</span>
                  <div className="flex justify-between items-center mt-1">
                    <span className="font-mono font-bold text-slate-800">
                      {inspectingSubscriber.responsesUsed.toLocaleString('en-IN')} / {inspectingSubscriber.responsesLimit === 0 ? "Unlimited" : inspectingSubscriber.responsesLimit.toLocaleString('en-IN')}
                    </span>
                    <span className="font-mono text-primary-600 font-bold">
                      {inspectingSubscriber.responsesLimit > 0 ? `${Math.round((inspectingSubscriber.responsesUsed / inspectingSubscriber.responsesLimit) * 100)}%` : "0%"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex gap-2">
              <button
                onClick={() => setInspectingSubscriber(null)}
                className="w-full py-2 rounded-lg bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition cursor-pointer"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}