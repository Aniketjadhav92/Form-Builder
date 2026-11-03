import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { api } from "@/lib/api";
import {
  Plus,
  Search,
  Trash2,
  Check,
  MoreVertical,
  Layers,
  CheckCircle2,
  Grid,
  List,
  ArrowDown,
  Clock,
  Edit3,
  Copy,
  X,
  ChevronDown,
  LayoutGrid,
  FolderKanban,
  User,
  Megaphone,
  Box,
  Users,
  Building,
  DollarSign,
  GraduationCap,
  CalendarDays,
  Sparkles
} from "lucide-react";

const categoryIcons = {
  Creators: FolderKanban,
  Personal: User,
  Marketing: Megaphone,
  Product: Box,
  HR: Users,
  Office: Building,
  Finance: DollarSign,
  Education: GraduationCap,
  Events: CalendarDays
};

const normalizeTemplate = (template) => ({
  ...template,
  id: template.id || template._id,
  status: String(template.status || "draft").toLowerCase() === "published" ? "Published" : "Draft",
  downloadsNum: template.downloadsNum ?? template.downloads ?? 0,
  downloads: String(template.downloads ?? template.downloadsNum ?? 0),
  themeSettings: template.themeSettings || template.styles || {}
});

export default function AdminTemplates() {
  const navigate = useNavigate();
  const location = useLocation();

  const [viewMode, setViewMode] = useState("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  const [activeMenuId, setActiveMenuId] = useState(null);
  const [statusToast, setStatusToast] = useState("");
  const [showMoreCategoriesModal, setShowMoreCategoriesModal] = useState(false);

  const categories = ["All", "Creators", "Personal", "Marketing", "Product", "HR", "Office", "Finance", "Education", "Events"];

  const visibleCategories = categories.slice(0, 5); 
  const overflowCategories = categories.slice(5);  

  const [templates, setTemplates] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api.admin.listTemplates()
      .then(({ templates: records = [] }) => setTemplates(records.map(normalizeTemplate)))
      .catch((error) => showToast(error.message || "Could not load templates."))
      .finally(() => setIsLoading(false));
  }, []);

  const showToast = (msg) => {
    setStatusToast(msg);
    setTimeout(() => setStatusToast(""), 3500);
  };

  const persistTemplates = (newTemplates) => setTemplates(newTemplates);

  useEffect(() => {
    if (location.state?.savedTemplate) {
      const newTpl = normalizeTemplate(location.state.savedTemplate);
      setTemplates((prev) => prev.some((t) => t.id === newTpl.id) ? prev.map((t) => t.id === newTpl.id ? newTpl : t) : [newTpl, ...prev]);
      setActiveCategory("All");
      setCurrentPage(1);
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  useEffect(() => {
    const handleOutsideClick = () => setActiveMenuId(null);
    window.addEventListener("click", handleOutsideClick);
    return () => window.removeEventListener("click", handleOutsideClick);
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, activeCategory]);

  const handleOpenCreateNewTemplatePage = () => {
    navigate("/admin/template-creation");
  };

  const handleOpenExistingTemplateInEditor = (template) => {
    navigate("/admin/template-creation", { state: { template } });
    setActiveMenuId(null);
  };

  const toggleStatus = async (id) => {
    const template = templates.find((item) => item.id === id);
    if (!template) return;
    try {
      const nextStatus = template.status === "Published" ? "draft" : "published";
      const response = await api.admin.updateTemplate(id, { status: nextStatus });
      setTemplates((prev) => prev.map((item) => item.id === id ? normalizeTemplate(response.template) : item));
      setActiveMenuId(null);
    } catch (error) {
      showToast(error.message || "Could not update template status.");
    }
  };

  const deleteTemplate = async (id) => {
    if (!window.confirm("Are you sure you want to remove this template?")) return;
    try {
      await api.admin.deleteTemplate(id);
      setTemplates((prev) => prev.filter((item) => item.id !== id));
      setActiveMenuId(null);
      showToast("Template removed from library");
    } catch (error) {
      showToast(error.message || "Could not delete template.");
    }
  };

  const duplicateTemplate = async (template) => {
    try {
      const response = await api.admin.createTemplate({ ...template, id: undefined, _id: undefined, status: "draft", title: `${template.title} (Copy)` });
      setTemplates((prev) => [normalizeTemplate(response.template), ...prev]);
      setActiveMenuId(null);
      showToast(`Created duplicate: "${template.title} (Copy)"`);
    } catch (error) {
      showToast(error.message || "Could not duplicate template.");
    }
  };

  const filteredTemplates = templates.filter((template) => {
    const matchesSearch =
      template.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (template.subtitle && template.subtitle.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (template.creator && template.creator.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory =
      activeCategory === "All" || template.category.toLowerCase() === activeCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  const totalPages = Math.ceil(filteredTemplates.length / itemsPerPage) || 1;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentTemplates = filteredTemplates.slice(indexOfFirstItem, indexOfLastItem);

  const totalDownloads = templates.reduce((acc, t) => acc + (t.downloadsNum || 0), 0);
  const publishedCount = templates.filter((t) => t.status === "Published").length;
  const draftCount = templates.filter((t) => t.status === "Draft").length;

  const isOverflowActive = overflowCategories.includes(activeCategory);

  return (
    <div
      onClick={() => setActiveMenuId(null)}
      className="w-full min-h-screen bg-slate-50 text-slate-900 font-sans antialiased p-4 sm:p-8 space-y-8"
    >
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-1 rounded-md bg-primary-600 text-white text-[11px] font-semibold tracking-wide uppercase shadow-xs">
                Repository
              </span>
              <span className="text-xs text-slate-300">/</span>
              <span className="text-xs font-medium text-slate-600">Global Library Management</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 mt-1">
              Form & Survey Templates
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Manage pre-built blueprints, customize form fields, and publish templates to the platform.
            </p>
          </div>

          <button
            onClick={handleOpenCreateNewTemplatePage}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-primary-600 text-white shadow-sm shadow-primary-500/25 hover:bg-primary-500 active:scale-98 transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Template</span>
          </button>
        </div>

        {statusToast && (
          <div className="p-3.5 rounded-xl bg-primary-50 text-primary-900 border border-primary-200 text-xs font-medium flex items-center gap-3 shadow-md animate-in fade-in duration-200">
            <Check className="w-4 h-4 text-primary-600" />
            <span>{statusToast}</span>
          </div>
        )}

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs hover:border-primary-500 transition">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-medium uppercase tracking-wider">Total Templates</span>
              <Layers className="w-4 h-4 text-primary-600" />
            </div>
            <div className="mt-4">
              <div className="text-2xl font-bold tracking-tight text-slate-900 font-mono">{templates.length}</div>
              <div className="mt-1 text-xs text-primary-600 font-medium">Across {categories.length - 1} categories</div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs hover:border-primary-500 transition">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-medium uppercase tracking-wider">Total Clones</span>
              <ArrowDown className="w-4 h-4 text-primary-600" />
            </div>
            <div className="mt-4">
              <div className="text-2xl font-bold tracking-tight text-slate-900 font-mono">{totalDownloads.toLocaleString()}</div>
              <div className="mt-1 text-xs text-primary-600 font-medium">Form instances launched</div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs hover:border-primary-500 transition">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-medium uppercase tracking-wider">Published</span>
              <CheckCircle2 className="w-4 h-4 text-primary-600" />
            </div>
            <div className="mt-4">
              <div className="text-2xl font-bold tracking-tight text-slate-900 font-mono">{publishedCount}</div>
              <div className="mt-1 text-xs text-slate-500 font-medium">Active in public gallery</div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs hover:border-primary-500 transition">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-medium uppercase tracking-wider">Drafts</span>
              <Clock className="w-4 h-4 text-primary-600" />
            </div>
            <div className="mt-4">
              <div className="text-2xl font-bold tracking-tight text-slate-900 font-mono">{draftCount}</div>
              <div className="mt-1 text-xs text-slate-500 font-medium">Under internal review</div>
            </div>
          </div>
        </div>

        {/* Filter & Compact Search Toolbar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 border-b border-slate-200 pb-5">
          {/* Category Tabs */}
          <div className="flex items-center bg-slate-200/60 p-1 rounded-xl text-xs font-medium overflow-x-auto gap-1 scrollbar-none">
            {visibleCategories.map((cat) => {
              const count = cat === "All" ? templates.length : templates.filter((t) => t.category.toLowerCase() === cat.toLowerCase()).length;
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg transition cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                    isActive ? "bg-white text-primary-600 shadow-sm font-semibold border border-primary-200/60" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono ${isActive ? "bg-primary-50 text-primary-600" : "bg-slate-300/60 text-slate-600"}`}>
                    {count}
                  </span>
                </button>
              );
            })}

            {/* Professional Grid Icon More Button */}
            <button
              onClick={() => setShowMoreCategoriesModal(true)}
              title="More Categories"
              className={`p-2 rounded-lg transition cursor-pointer flex items-center justify-center ${
                isOverflowActive
                  ? "bg-white text-primary-600 shadow-sm border border-primary-200/60 font-bold"
                  : "bg-white/70 text-slate-600 hover:text-primary-600 hover:bg-white border border-transparent hover:border-slate-200 shadow-2xs"
              }`}
            >
              <LayoutGrid className="w-4 h-4 text-primary-600" />
            </button>
          </div>

          {/* Compact Search & View Switcher */}
          <div className="flex items-center gap-2.5 shrink-0 self-end md:self-auto">
            <div className="relative w-44 sm:w-56">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search templates..."
                className="w-full pl-8 pr-7 py-1.5 h-9 bg-white border border-slate-200 rounded-xl text-xs outline-none focus:border-primary-500 shadow-2xs placeholder:text-slate-400 transition"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
                  title="Clear search"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            <div className="flex items-center h-9 bg-white border border-slate-200 p-0.5 rounded-xl shadow-2xs">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-1.5 rounded-lg transition cursor-pointer ${viewMode === "grid" ? "bg-primary-50 text-primary-600 shadow-2xs font-bold" : "text-slate-400 hover:text-slate-700"}`}
                title="Grid View"
              >
                <Grid className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setViewMode("table")}
                className={`p-1.5 rounded-lg transition cursor-pointer ${viewMode === "table" ? "bg-primary-50 text-primary-600 shadow-2xs font-bold" : "text-slate-400 hover:text-slate-700"}`}
                title="Table View"
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* GRID VIEW */}
        {viewMode === "grid" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {currentTemplates.length === 0 ? (
              <div className="col-span-full text-center py-16 bg-white rounded-2xl border border-slate-200 p-8 text-slate-400 text-xs font-medium">
                No templates found matching your search.
              </div>
            ) : (
              currentTemplates.map((template) => (
                <div
                  key={template.id}
                  className="group bg-white rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md hover:border-primary-400 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  <div
                    onClick={() => handleOpenExistingTemplateInEditor(template)}
                    className="relative h-48 w-full bg-slate-900 overflow-hidden cursor-pointer"
                  >
                    <img
                      src={template.imageUrl}
                      alt={template.title}
                      className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10">
                      <span className="px-2.5 py-1 rounded-md text-[10px] font-semibold tracking-wide uppercase bg-white/90 text-slate-900">
                        {template.category}
                      </span>
                      <span className={`px-2.5 py-1 rounded-md text-[10px] font-semibold text-white ${template.status === "Published" ? "bg-primary-600" : "bg-slate-600"}`}>
                        {template.status}
                      </span>
                    </div>

                    <div className="absolute bottom-3.5 left-4 right-4 z-10">
                      <h3 className="text-base font-bold text-white tracking-tight leading-snug group-hover:text-primary-300 transition">
                        {template.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                      {template.subtitle || template.description}
                    </p>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                      <span className="font-medium text-slate-700">by {template.creator || "Admin"}</span>
                      <div className="flex items-center gap-1 font-mono text-[11px] font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">
                        <ArrowDown className="w-3 h-3 text-slate-400" />
                        <span>{template.downloads || "0"}</span>
                      </div>
                    </div>
                  </div>

                  <div className="px-4 py-3 bg-slate-50 border-t border-slate-100 flex items-center gap-2">
                    <button
                      onClick={() => handleOpenExistingTemplateInEditor(template)}
                      className="flex-1 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-primary-50 hover:text-primary-600 transition cursor-pointer flex items-center justify-center gap-1.5 shadow-2xs"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-primary-600" />
                      <span>Open in Builder</span>
                    </button>

                    <div className="relative">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveMenuId(activeMenuId === template.id ? null : template.id);
                        }}
                        className="p-2 rounded-xl border border-slate-200 bg-white text-slate-500 hover:text-primary-600 hover:bg-primary-50 transition cursor-pointer shadow-2xs"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>

                      {activeMenuId === template.id && (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="absolute right-0 bottom-10 w-48 bg-white border border-slate-200 rounded-xl shadow-xl py-1.5 z-40 text-xs text-slate-700 space-y-0.5 animate-in fade-in"
                        >
                          <button
                            onClick={() => handleOpenExistingTemplateInEditor(template)}
                            className="w-full px-3.5 py-2 text-left hover:bg-primary-50 hover:text-primary-600 flex items-center gap-2 cursor-pointer font-medium"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Customize Template</span>
                          </button>
                          <button
                            onClick={() => duplicateTemplate(template)}
                            className="w-full px-3.5 py-2 text-left hover:bg-primary-50 hover:text-primary-600 flex items-center gap-2 cursor-pointer font-medium"
                          >
                            <Copy className="w-3.5 h-3.5" />
                            <span>Duplicate</span>
                          </button>
                          <button
                            onClick={() => toggleStatus(template.id)}
                            className="w-full px-3.5 py-2 text-left hover:bg-primary-50 hover:text-primary-600 flex items-center gap-2 cursor-pointer font-medium"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Set to {template.status === "Published" ? "Draft" : "Published"}</span>
                          </button>
                          <div className="border-t border-slate-100 my-1" />
                          <button
                            onClick={() => deleteTemplate(template.id)}
                            className="w-full px-3.5 py-2 text-left hover:bg-rose-50 text-rose-600 flex items-center gap-2 cursor-pointer font-medium"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete Template</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TABLE VIEW */}
        {viewMode === "table" && (
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-2xs">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  <th className="py-4 px-5">Template Name</th>
                  <th className="py-4 px-4">Category</th>
                  <th className="py-4 px-4">Questions</th>
                  <th className="py-4 px-4">Downloads</th>
                  <th className="py-4 px-4">Status</th>
                  <th className="py-4 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {currentTemplates.map((template) => (
                  <tr
                    key={template.id}
                    onClick={() => handleOpenExistingTemplateInEditor(template)}
                    className="hover:bg-primary-50/30 transition-colors cursor-pointer group"
                  >
                    <td className="py-4 px-5 font-semibold text-slate-900 group-hover:text-primary-600">
                      {template.title}
                    </td>
                    <td className="py-4 px-4">
                      <span className="px-2.5 py-1 rounded-md text-[10px] font-medium bg-slate-100 text-slate-700 border border-slate-200">
                        {template.category}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-mono">{template.blocks ? template.blocks.length : 4} blocks</td>
                    <td className="py-4 px-4 font-mono font-medium">{template.downloads || "0"}</td>
                    <td className="py-4 px-4">
                      <span className={`px-2.5 py-1 rounded-md text-[10px] font-semibold ${template.status === "Published" ? "bg-primary-50 text-primary-700 border border-primary-200" : "bg-slate-100 text-slate-700 border border-slate-200"}`}>
                        {template.status}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-right">
                      <div className="flex items-center justify-end gap-1.5" onClick={(e) => e.stopPropagation()}>
                        <button onClick={() => handleOpenExistingTemplateInEditor(template)} className="p-2 rounded-lg text-slate-400 hover:text-primary-600 cursor-pointer" title="Edit">
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button onClick={() => toggleStatus(template.id)} className="p-2 rounded-lg text-slate-400 hover:text-primary-600 cursor-pointer" title="Toggle Status">
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                        <button onClick={() => deleteTemplate(template.id)} className="p-2 rounded-lg text-slate-400 hover:text-rose-600 cursor-pointer" title="Delete">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* PAGINATION */}
        {filteredTemplates.length > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-200">
            <span className="text-xs text-slate-500">
              Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredTemplates.length)} of {filteredTemplates.length} templates
            </span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                disabled={currentPage === 1}
                className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-700 disabled:opacity-40 hover:bg-slate-50 transition cursor-pointer"
              >
                Previous
              </button>
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                  <button
                    key={num}
                    onClick={() => setCurrentPage(num)}
                    className={`w-8 h-8 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center justify-center ${
                      currentPage === num ? "bg-primary-600 text-white shadow-sm" : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-700 disabled:opacity-40 hover:bg-slate-50 transition cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        )}

      </div>

      {/* COMPACT & PROFESSIONAL CATEGORIES MODAL */}
      {showMoreCategoriesModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4 text-slate-900 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl border border-slate-200/80 max-w-xl w-full overflow-hidden flex flex-col transform transition-all">
            
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-primary-50/40">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-primary-500 text-white flex items-center justify-center shadow-md shadow-primary-500/20">
                  <LayoutGrid className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm text-slate-900 tracking-tight">Explore Categories</h3>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold bg-primary-50 text-primary-600 border border-primary-200/60">
                      <Sparkles className="w-2.5 h-2.5" /> Pro
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 font-medium">Select a category blueprint to filter library</p>
                </div>
              </div>
              <button
                onClick={() => setShowMoreCategoriesModal(false)}
                className="w-7 h-7 rounded-full border border-slate-200 bg-white text-slate-400 hover:text-slate-700 hover:bg-slate-50 transition flex items-center justify-center cursor-pointer shadow-2xs"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Modal Card Grid Body */}
            <div className="p-5 grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-[55vh] overflow-y-auto bg-slate-50/50">
              {overflowCategories.map((cat) => {
                const count = templates.filter((t) => t.category.toLowerCase() === cat.toLowerCase()).length;
                const isSelected = activeCategory === cat;
                const CatIcon = categoryIcons[cat] || LayoutGrid;

                return (
                  <div
                    key={cat}
                    onClick={() => {
                      setActiveCategory(cat);
                      setShowMoreCategoriesModal(false);
                    }}
                    className={`group relative p-3 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between space-y-3 shadow-xs hover:shadow-md ${
                      isSelected
                        ? "bg-primary-50/80 border-primary-500 ring-1 ring-primary-500/20"
                        : "bg-white border-slate-200/80 hover:border-primary-400 hover:bg-primary-50/70"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${
                        isSelected 
                          ? "bg-primary-600 text-white shadow-xs" 
                          : "bg-slate-100 text-slate-600 group-hover:bg-primary-600 group-hover:text-white"
                      }`}>
                        <CatIcon className="w-3.5 h-3.5 transition-colors" />
                      </div>
                      
                      {isSelected && (
                        <span className="px-1.5 py-0.5 rounded-md text-[9px] font-bold bg-primary-100 text-primary-800 flex items-center gap-0.5">
                          <Check className="w-2.5 h-2.5 stroke-[3]" /> Active
                        </span>
                      )}
                    </div>

                    <div>
                      <span className={`text-xs font-bold block truncate transition-colors ${isSelected ? "text-primary-950" : "text-slate-800 group-hover:text-primary-900"}`}>
                        {cat}
                      </span>
                      <span className="inline-block mt-0.5 text-[10px] font-mono text-slate-400 group-hover:text-primary-700/80 font-medium">
                        {count} {count === 1 ? "template" : "templates"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3 bg-white border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] text-slate-400 font-medium">
                Advanced filters active
              </span>
              <button
                onClick={() => setShowMoreCategoriesModal(false)}
                className="px-5 py-2 rounded-xl bg-primary-600 hover:bg-primary-500 text-white font-semibold text-xs tracking-wide transition shadow-sm shadow-primary-500/20 cursor-pointer active:scale-98"
              >
                Done
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}