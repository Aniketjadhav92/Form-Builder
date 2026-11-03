import React, { useRef, useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { api } from "@/lib/api";
import {
  ArrowLeft,
  ArrowRight,
  Palette,
  Settings,
  Eye,
  X,
  Plus,
  Upload,
  ChevronDown,
  Type,
  Mail,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Hash,
  Phone,
  CheckSquare,
  Award,
  Calendar,
  Heading as HeadingIcon,
  Star,
  Copy,
  Trash2,
  ArrowUp,
  ArrowDown,
  Command,
  FileText,
  Download,
  ChevronRight,
  Image as ImageIcon,
  Link as LinkIcon,
  Globe2,
  Camera,
  Play,
  BriefcaseBusiness,
  MessageCircle,
  Clock,
  FileUp,
  ListChecks,
  ShieldCheck,
  Monitor,
  Smartphone,
  Sparkles,
  Maximize2,
  Minimize2,
  GripVertical,
  Move
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Static config                                                     */
/* ------------------------------------------------------------------ */

const FONT_OPTIONS = ["Lexend", "Inter", "Roboto", "Plus Jakarta Sans", "Serif Classic", "Monospace"];
const CATEGORY_OPTIONS = ["Creators", "Personal", "Marketing", "Product", "HR", "Office"];

const FALLBACK_COVER =
  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80";

const DEFAULT_SECTION_ORDER = ["cover", "header", "logo", "blocks"];

const BLOCK_TYPES = [
  { type: "text", label: "Short Text", desc: "Single line input", icon: Type },
  { type: "email", label: "Email Address", desc: "Validated email input", icon: Mail },
  { type: "textarea", label: "Long Text", desc: "Paragraph response", icon: AlignLeft },
  { type: "number", label: "Number Input", desc: "Numeric field", icon: Hash },
  { type: "phone", label: "Phone Number", desc: "Contact phone", icon: Phone },
  { type: "select", label: "Dropdown", desc: "Single selection", icon: ChevronDown },
  { type: "checkbox", label: "Checkboxes", desc: "Multi-select options", icon: CheckSquare },
  { type: "multiple_choice", label: "Multiple Choice", desc: "Choose one option", icon: ListChecks },
  { type: "rating", label: "Star Rating", desc: "Satisfaction score", icon: Award },
  { type: "date", label: "Date Picker", desc: "Date selector", icon: Calendar },
  { type: "time", label: "Time Picker", desc: "Choose a time", icon: Clock },
  { type: "url", label: "Website Link", desc: "Validated URL", icon: LinkIcon },
  { type: "file", label: "File Upload", desc: "Upload any file", icon: FileUp },
  { type: "image", label: "Image Upload", desc: "Upload an image", icon: ImageIcon },
  { type: "legal", label: "Legal Consent", desc: "Agreement checkbox", icon: ShieldCheck },
  { type: "social", label: "Social Links", desc: "Website and social profiles", icon: LinkIcon },
  { type: "heading", label: "Section Heading", desc: "Divider header", icon: HeadingIcon }
];

const BLOCK_ICONS = BLOCK_TYPES.reduce((acc, b) => ({ ...acc, [b.type]: b.icon }), {});

const SOCIAL_NETWORKS = [
  { key: "website", label: "Website", icon: Globe2, color: "#334155", placeholder: "https://yourwebsite.com" },
  { key: "instagram", label: "Instagram", icon: Camera, color: "#E1306C", placeholder: "https://instagram.com/username" },
  { key: "youtube", label: "YouTube", icon: Play, color: "#FF0000", placeholder: "https://youtube.com/@channel" },
  { key: "linkedin", label: "LinkedIn", icon: BriefcaseBusiness, color: "#0A66C2", placeholder: "https://linkedin.com/in/username" },
  { key: "facebook", label: "Facebook", icon: MessageCircle, color: "#1877F2", placeholder: "https://facebook.com/username" },
  { key: "x", label: "X / Twitter", icon: LinkIcon, color: "#000000", placeholder: "https://x.com/username" }
];

const DEFAULT_SOCIAL_OPTIONS = SOCIAL_NETWORKS.slice(0, 3).map(({ key, label }) => ({
  network: key,
  label,
  value: ""
}));

const OPTION_BRAND_LOGOS = {
  google: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/google.svg",
  twitter: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/x.svg",
  x: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/x.svg",
  facebook: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/facebook.svg",
  instagram: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/instagram.svg",
  linkedin: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/linkedin.svg",
  youtube: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/youtube.svg",
  tiktok: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/tiktok.svg",
  github: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/github.svg",
  whatsapp: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/whatsapp.svg",
  reddit: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/reddit.svg"
};

const OPTION_BRAND_CHOICES = [
  { key: "google", label: "Google", color: "#4285F4", domain: "www.google.com" },
  { key: "twitter", label: "Twitter / X", color: "#111827", domain: "www.x.com" },
  { key: "facebook", label: "Facebook", color: "#1877F2", domain: "www.facebook.com" },
  { key: "instagram", label: "Instagram", color: "#E1306C", domain: "www.instagram.com" },
  { key: "linkedin", label: "LinkedIn", color: "#0A66C2", domain: "www.linkedin.com" },
  { key: "youtube", label: "YouTube", color: "#FF0000", domain: "www.youtube.com" },
  { key: "tiktok", label: "TikTok", color: "#111827", domain: "www.tiktok.com" },
  { key: "github", label: "GitHub", color: "#24292F", domain: "www.github.com" },
  { key: "whatsapp", label: "WhatsApp", color: "#25D366", domain: "www.whatsapp.com" },
  { key: "reddit", label: "Reddit", color: "#FF4500", domain: "www.reddit.com" }
];

const getOptionBrandLogo = (value) => {
  const key = String(value || "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
  const aliases = {
    twiter: "twitter",
    twitterx: "twitter",
    xcom: "x",
    fb: "facebook",
    ig: "instagram",
    yt: "youtube",
    in: "linkedin"
  };
  const matched = aliases[key] || Object.keys(OPTION_BRAND_LOGOS).find((brand) => key === brand || key.includes(brand));
  return matched ? OPTION_BRAND_LOGOS[matched] : null;
};

const getOptionBrandColor = (value) => {
  const key = String(value || "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
  const aliases = { twiter: "twitter", twitterx: "twitter", xcom: "x", fb: "facebook", ig: "instagram", yt: "youtube", in: "linkedin" };
  const matched = aliases[key] || Object.keys(OPTION_BRAND_LOGOS).find((brand) => key === brand || key.includes(brand));
  return OPTION_BRAND_CHOICES.find((item) => item.key === matched)?.color || "#64748b";
};

function ColoredBrandLogo({ logo, color, className = "w-4 h-4" }) {
  return (
    <span
      className={`${className} inline-block shrink-0 bg-current`}
      style={{
        color,
        WebkitMaskImage: `url(${logo})`,
        maskImage: `url(${logo})`,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskSize: "contain",
        maskSize: "contain"
      }}
      aria-hidden="true"
    />
  );
}

function OptionBrandIcon({ option }) {
  const value = typeof option === "string" ? option : option?.value;
  const brandKey = typeof option === "object" && option ? option.brand : null;
  const matched = brandKey ? OPTION_BRAND_CHOICES.find((item) => item.key === brandKey) : null;
  return matched ? (
    <span className="relative w-4 h-4 shrink-0 inline-flex items-center justify-center">
      <ColoredBrandLogo logo={OPTION_BRAND_LOGOS[matched.key]} color={matched.color} />
    </span>
  ) : (
    <span className="w-4 h-4 shrink-0" aria-hidden="true" />
  );
}

function BrandOptionPicker({ brand, onSelect }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const selected = OPTION_BRAND_CHOICES.find((item) => item.key === brand);

  useEffect(() => {
    if (!open) return undefined;
    const closeOutside = (event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  return (
    <div className="relative shrink-0" ref={wrapRef}>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="w-7 h-7 flex items-center justify-center rounded-lg border border-transparent hover:border-slate-200 transition cursor-pointer"
        title="Choose a logo"
        aria-label="Choose a logo"
      >
        {selected ? (
          <ColoredBrandLogo logo={OPTION_BRAND_LOGOS[selected.key]} color={selected.color} className="w-4.5 h-4.5" />
        ) : (
          <Globe2 className="w-4 h-4 text-slate-300" />
        )}
      </button>
      {open && (
        <div className="absolute left-0 top-9 z-50 w-52 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl grid grid-cols-2 gap-1">
          <button
            type="button"
            onClick={() => { onSelect(null); setOpen(false); }}
            className="col-span-2 flex items-center gap-2 rounded-lg px-2 py-2 text-left text-[10px] font-semibold text-slate-500 hover:bg-slate-50 cursor-pointer"
          >
            <Globe2 className="w-4 h-4 text-slate-300" />
            <span>No logo</span>
          </button>
          {OPTION_BRAND_CHOICES.map((item) => (
            <button
              type="button"
              key={item.key}
              onClick={() => { onSelect(item.key); setOpen(false); }}
              className="flex items-center gap-2 rounded-lg px-2 py-2 text-left text-[10px] font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <ColoredBrandLogo logo={OPTION_BRAND_LOGOS[item.key]} color={item.color} className="w-4 h-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const SOCIAL_NETWORK_LOGO_KEY = {
  instagram: "instagram",
  youtube: "youtube",
  linkedin: "linkedin",
  facebook: "facebook",
  x: "x",
  website: null
};

function SocialNetworkPicker({ network, onSelect }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const current = SOCIAL_NETWORKS.find((item) => item.key === network) || SOCIAL_NETWORKS[0];
  const logoKey = SOCIAL_NETWORK_LOGO_KEY[current.key];

  useEffect(() => {
    if (!open) return undefined;
    const closeOutside = (event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  return (
    <div className="relative shrink-0" ref={wrapRef}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-7 h-7 flex items-center justify-center rounded-lg border border-transparent hover:border-slate-200 transition cursor-pointer"
        title={`Network: ${current.label}`}
        aria-label={`Network: ${current.label}`}
      >
        {logoKey ? (
          <ColoredBrandLogo logo={OPTION_BRAND_LOGOS[logoKey]} color={current.color} className="w-4.5 h-4.5" />
        ) : (
          <Globe2 className="w-4 h-4" style={{ color: current.color }} />
        )}
      </button>
      {open && (
        <div className="absolute left-0 top-9 z-50 w-52 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl grid grid-cols-2 gap-1">
          {SOCIAL_NETWORKS.map((item) => {
            const itemLogoKey = SOCIAL_NETWORK_LOGO_KEY[item.key];
            return (
              <button
                type="button"
                key={item.key}
                onClick={() => { onSelect(item.key); setOpen(false); }}
                className="flex items-center gap-2 rounded-lg px-2 py-2 text-left text-[10px] font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                {itemLogoKey ? (
                  <ColoredBrandLogo logo={OPTION_BRAND_LOGOS[itemLogoKey]} color={item.color} className="w-4 h-4 shrink-0" />
                ) : (
                  <Globe2 className="w-4 h-4 shrink-0" style={{ color: item.color }} />
                )}
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function PreviewDropdown({ options = [], theme, inputBg, inputBorder, t, effectiveText }) {
  const [open, setOpen] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const selected = selectedIdx !== null ? options[selectedIdx] : null;

  return (
    <div className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="tc-preview-input w-full outline-none flex items-center justify-between gap-2 text-left cursor-pointer"
        style={{
          background: inputBg,
          height: `${t.inputHeight}px`,
          borderWidth: `${t.inputBorderWidth}px`,
          borderStyle: "solid",
          borderColor: inputBorder,
          borderRadius: `${t.inputBorderRadius}px`,
          padding: "0 12px",
          fontSize: 14,
          color: selected ? effectiveText : (theme.inputPlaceholder || "#94a3b8")
        }}
      >
        <div className="flex items-center gap-2 min-w-0 flex-1">
          {selected && <OptionBrandIcon option={selected} />}
          <span className="truncate">{selected?.value || "Select an option..."}</span>
        </div>
        <ChevronDown className="w-4 h-4 opacity-50 shrink-0 ml-2" />
      </button>
      {open && (
        <div
          className="absolute z-30 left-0 right-0 mt-1 max-h-56 overflow-y-auto rounded-xl border bg-white shadow-xl"
          style={{ borderColor: inputBorder }}
        >
          {options.map((option, idx) => (
            <button
              type="button"
              key={idx}
              onClick={() => { setSelectedIdx(idx); setOpen(false); }}
              className="w-full flex items-center gap-2 px-3 py-2 text-left text-sm hover:bg-slate-50 cursor-pointer"
              style={{ color: theme.textColor }}
            >
              <OptionBrandIcon option={option} />
              <span className="truncate">{option?.value}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const DEFAULT_THEME = {
  themeMode: "Light",
  font: "Lexend",
  background: "#ffffff",
  textColor: "#0F172A",
  buttonBg: "#2d5bff",
  buttonTextColor: "#ffffff",
  accent: "#2d5bff",
  pageWidth: 700,
  baseFontSize: 16,
  logoWidth: 80,
  logoHeight: 80,
  logoRadius: 16,
  logoPosition: "bottom-left",
  coverHeight: 380,
  inputWidth: "100%",
  inputHeight: 42,
  inputBg: "#ffffff",
  inputPlaceholder: "#94a3b8",
  inputBorderWidth: 1,
  inputBorderRadius: 12,
  buttonWidthMode: "auto",
  buttonHeight: 42,
  buttonAlign: "left",
  buttonFontSize: 16,
  buttonCornerRadius: 12,
  buttonVMargin: 16,
  buttonHPadding: 22,
  customCss: "<style>\n/* Add custom CSS rules here */\n.form-block {\n\n}\n</style>"
};

const fontFamilyFor = (font) => {
  if (font === "Serif Classic") return "Georgia, 'Times New Roman', serif";
  if (font === "Monospace") return "'JetBrains Mono', Menlo, Consolas, monospace";
  if (font === "Lexend") return "Lexend, sans-serif";
  if (font === "Roboto") return "Roboto, Arial, sans-serif";
  if (font === "Plus Jakarta Sans") return "'Plus Jakarta Sans', sans-serif";
  return "Inter, sans-serif";
};

const isColorDark = (hex) => {
  if (!hex || typeof hex !== "string") return false;
  let clean = hex.replace("#", "").trim();
  if (clean.length === 3) {
    clean = clean.split("").map((c) => c + c).join("");
  }
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16) || 0;
  const g = parseInt(clean.slice(2, 4), 16) || 0;
  const b = parseInt(clean.slice(4, 6), 16) || 0;
  return (r * 299 + g * 587 + b * 114) / 1000 < 140;
};

const num = (v, d) => (v === "" || v === null || v === undefined || !Number.isFinite(Number(v)) ? d : Number(v));

const fileToDataUrl = (file, maxDim, mime = "image/jpeg", quality = 0.85) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      if (file.type === "image/svg+xml" || file.type === "image/gif") {
        resolve(reader.result);
        return;
      }
      const img = new Image();
      img.onerror = () => resolve(reader.result);
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL(mime, quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

const normalizeOrder = (order) => {
  if (!Array.isArray(order)) return [...DEFAULT_SECTION_ORDER];
  const valid = order.filter((id, i) => DEFAULT_SECTION_ORDER.includes(id) && order.indexOf(id) === i);
  DEFAULT_SECTION_ORDER.forEach((id) => {
    if (!valid.includes(id)) valid.push(id);
  });
  return valid;
};

const initialFrom = (tpl) => {
  const settings = tpl?.themeSettings || tpl?.styles || {};
  const { coverPositionY, ...restTheme } = settings;
  let cover = "";
  if (tpl) {
    if (tpl.coverUrl !== undefined) cover = tpl.coverUrl || "";
    else cover = tpl.imageUrl && tpl.imageUrl !== FALLBACK_COVER ? tpl.imageUrl : "";
  }
  
  return {
    title: tpl?.title || "",
    category: tpl?.category || "Creators",
    description:
      tpl?.subtitle ||
      tpl?.description ||
      "Please complete all required fields below. Your responses are encrypted and secure.",
    buttonText: tpl?.buttonText || "Submit",
    blocks: (tpl?.blocks || []).map((block) => ({
      inputPosition: "bottom",
      ...block,
      options:
        block.type === "social"
          ? (block.options || DEFAULT_SOCIAL_OPTIONS).map((option) => {
              if (typeof option === "string") return { network: "website", label: "Website", value: option };
              return { ...option };
            })
          : (block.options || []).map((option) =>
              typeof option === "string" ? { value: option, brand: null } : option
            )
    })),
    logoUrl: tpl?.logoUrl || "",
    coverUrl: cover,
    coverPositionY: num(coverPositionY, 50),
    theme: { 
      ...DEFAULT_THEME, 
      ...restTheme,
      buttonBg: restTheme.buttonBg || DEFAULT_THEME.buttonBg 
    },
    sectionOrder: normalizeOrder(tpl?.sectionOrder)
  };
};

/* ------------------------------------------------------------------ */
/*  Small reusable field primitives (Dark Mode Supported)             */
/* ------------------------------------------------------------------ */

function FieldLabel({ children, isDark }) {
  return (
    <label className={`font-semibold block mb-1 text-xs ${isDark ? "text-slate-300" : "text-slate-600"}`}>
      {children}
    </label>
  );
}

function SectionHeading({ children, pro, isDark }) {
  return (
    <div className="flex items-center gap-2">
      <h4 className={`font-bold text-xs uppercase tracking-wide ${isDark ? "text-slate-200" : "text-slate-800"}`}>
        {children}
      </h4>
      {pro && (
        <span className="px-1.5 py-0.5 rounded-full bg-primary-500/10 text-primary-400 text-[9px] font-bold uppercase border border-primary-500/20">
          Pro
        </span>
      )}
    </div>
  );
}

function ColorField({ label, value, onChange, isDark }) {
  return (
    <div>
      <FieldLabel isDark={isDark}>{label}</FieldLabel>
      <div
        className="flex items-center gap-2 border rounded-xl px-2 py-1.5 transition"
        style={{
          backgroundColor: isDark ? "#1e293b" : "#ffffff",
          borderColor: isDark ? "#334155" : "#e2e8f0"
        }}
      >
        <input
          type="color"
          value={value || "#000000"}
          onChange={(e) => onChange(e.target.value)}
          className="w-6 h-6 rounded-md border-0 cursor-pointer bg-transparent shrink-0"
        />
        <input
          type="text"
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 outline-none font-mono bg-transparent w-0 text-xs"
          style={{ color: isDark ? "#f8fafc" : "#334155" }}
        />
      </div>
    </div>
  );
}

function NumberField({ label, value, onChange, suffix = "px", isDark }) {
  return (
    <div>
      <FieldLabel isDark={isDark}>{label}</FieldLabel>
      <div
        className="flex items-center border rounded-xl px-3 py-2 gap-1 transition"
        style={{
          backgroundColor: isDark ? "#1e293b" : "#ffffff",
          borderColor: isDark ? "#334155" : "#e2e8f0"
        }}
      >
        <input
          type="number"
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value === "" ? "" : Number(e.target.value))}
          className="w-full outline-none bg-transparent text-xs"
          style={{ color: isDark ? "#f8fafc" : "#334155" }}
        />
        {suffix && <span className="text-slate-400 shrink-0 text-xs">{suffix}</span>}
      </div>
    </div>
  );
}

function TextField({ label, value, onChange, placeholder, isDark }) {
  return (
    <div>
      {label && <FieldLabel isDark={isDark}>{label}</FieldLabel>}
      <input
        type="text"
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border rounded-xl px-3 py-2 outline-none transition text-xs"
        style={{
          backgroundColor: isDark ? "#1e293b" : "#ffffff",
          borderColor: isDark ? "#334155" : "#e2e8f0",
          color: isDark ? "#f8fafc" : "#334155"
        }}
      />
    </div>
  );
}

function ToggleIconGroup({ options, value, onChange, isDark }) {
  return (
    <div
      className="flex items-center gap-1 border rounded-xl p-1 transition"
      style={{
        backgroundColor: isDark ? "#1e293b" : "#ffffff",
        borderColor: isDark ? "#334155" : "#e2e8f0"
      }}
    >
      {options.map(({ key, label, icon: Icon }) => (
        <button
          key={key}
          type="button"
          onClick={() => onChange(key)}
          title={label}
          className={`flex-1 py-1.5 px-2 rounded-lg flex items-center justify-center gap-1 transition cursor-pointer text-xs ${
            value === key
              ? "bg-primary-500/20 text-primary-400 font-bold"
              : isDark
              ? "text-slate-400 hover:text-slate-200"
              : "text-slate-400 hover:text-slate-600"
          }`}
        >
          {Icon && <Icon className="w-3.5 h-3.5" />}
          {label && <span className="text-[10px]">{label}</span>}
        </button>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Component                                                    */
/* ------------------------------------------------------------------ */

export default function TemplateCreation({ onBack }) {
  const navigate = useNavigate();
  const location = useLocation();

  const existingTemplate = location.state?.template;
  const [init] = useState(() => initialFrom(existingTemplate));

  const [title, setTitle] = useState(init.title);
  const [category, setCategory] = useState(init.category);
  const [description, setDescription] = useState(init.description);
  const [buttonText, setButtonText] = useState(init.buttonText);
  const [blocks, setBlocks] = useState(init.blocks);
  const [showStarterCards, setShowStarterCards] = useState(!init.blocks.length);
  const [logoUrl, setLogoUrl] = useState(init.logoUrl);
  const [coverUrl, setCoverUrl] = useState(init.coverUrl);

  const [isRepositioningCover, setIsRepositioningCover] = useState(false);
  const [coverPositionY, setCoverPositionY] = useState(init.coverPositionY);
  const [tempCoverPositionY, setTempCoverPositionY] = useState(init.coverPositionY);

  const [theme, setTheme] = useState(init.theme);
  const [sectionOrder, setSectionOrder] = useState(init.sectionOrder);

  const [draggedSectionIndex, setDraggedSectionIndex] = useState(null);
  const [dragOverSectionIndex, setDragOverSectionIndex] = useState(null);

  const [draggedBlockIndex, setDraggedBlockIndex] = useState(null);
  const [dragOverBlockIndex, setDragOverBlockIndex] = useState(null);
  const [draggedInputBlockId, setDraggedInputBlockId] = useState(null);
  const [dragOverInputBlockId, setDragOverInputBlockId] = useState(null);
  const [dragOverInputPosition, setDragOverInputPosition] = useState(null);
  const [openTypePickerBlockId, setOpenTypePickerBlockId] = useState(null);
  const [openActionBlockId, setOpenActionBlockId] = useState(null);

  const [showCustomize, setShowCustomize] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [previewDevice, setPreviewDevice] = useState("desktop");
  const [showBlockPicker, setShowBlockPicker] = useState(false);
  const [showSlashMenu, setShowSlashMenu] = useState(false);
  const [slashQuery, setSlashQuery] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (openActionBlockId === null) return undefined;

    const closeActionsOutside = (event) => {
      if (
        !event.target.closest("[data-question-action-controls]") &&
        !event.target.closest("[data-question-drag-handle]")
      ) {
        setOpenActionBlockId(null);
      }
    };

    document.addEventListener("pointerdown", closeActionsOutside);
    return () => document.removeEventListener("pointerdown", closeActionsOutside);
  }, [openActionBlockId]);

  const logoInputRef = useRef(null);
  const coverInputRef = useRef(null);
  const importInputRef = useRef(null);
  const firstRun = useRef(true);

  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    if (!existingTemplate) return;
    const next = initialFrom(existingTemplate);
    setTitle(next.title);
    setCategory(next.category);
    setDescription(next.description);
    setButtonText(next.buttonText);
    setBlocks(next.blocks);
    setShowStarterCards(!next.blocks.length);
    setLogoUrl(next.logoUrl);
    setCoverUrl(next.coverUrl);
    setCoverPositionY(next.coverPositionY);
    setTempCoverPositionY(next.coverPositionY);
    setTheme(next.theme);
    setSectionOrder(next.sectionOrder);
  }, [existingTemplate]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate("/admin/templates");
    }
  };

  const updateTheme = (patch) => {
    setTheme((prev) => {
      const next = { ...prev, ...patch };
      if (patch.themeMode === "Dark" && prev.themeMode !== "Dark") {
        next.themeMode = "Dark";
        next.background = "#0f172a";
        next.textColor = "#f8fafc";
        next.inputBg = "#1e293b";
        next.inputPlaceholder = "#64748b";
      } else if (patch.themeMode === "Light" && prev.themeMode !== "Light") {
        next.themeMode = "Light";
        next.background = "#ffffff";
        next.textColor = "#0F172A";
        next.inputBg = "#ffffff";
        next.inputPlaceholder = "#94a3b8";
      }
      return next;
    });
  };

  /* ------------------------------------------------------------------ */
  /*  Derived theme values                                              */
  /* ------------------------------------------------------------------ */

  const t = {
    ...theme,
    pageWidth: num(theme.pageWidth, 700),
    baseFontSize: num(theme.baseFontSize, 16),
    logoWidth: num(theme.logoWidth, 80),
    logoHeight: num(theme.logoHeight, 80),
    logoRadius: num(theme.logoRadius, 16),
    coverHeight: num(theme.coverHeight, 380),
    inputHeight: num(theme.inputHeight, 42),
    inputBorderWidth: num(theme.inputBorderWidth, 1),
    inputBorderRadius: num(theme.inputBorderRadius, 12),
    buttonHeight: num(theme.buttonHeight, 42),
    buttonFontSize: num(theme.buttonFontSize, 16),
    buttonCornerRadius: num(theme.buttonCornerRadius, 12),
    buttonVMargin: num(theme.buttonVMargin, 16),
    buttonHPadding: num(theme.buttonHPadding, 22)
  };

  const isDark = theme.themeMode === "Dark" || isColorDark(theme.background);

  const effectiveBg =
    theme.themeMode === "Dark" ? (!isColorDark(theme.background) ? "#0f172a" : theme.background) : theme.background;

  const effectiveText = isDark
    ? isColorDark(theme.textColor)
      ? "#f8fafc"
      : theme.textColor
    : theme.textColor || "#0F172A";

  const cardBg = isDark ? "#1e293b" : "#ffffff";
  const cardBorder = isDark ? "#334155" : "#e2e8f0";

  const inputBg = isDark
    ? !isColorDark(theme.inputBg)
      ? "#0f172a"
      : theme.inputBg
    : theme.inputBg || "#ffffff";

  const inputBorder = isDark ? "#334155" : "#e2e8f0";
  const pos = theme.logoPosition || "bottom-left";

  const coverIdx = sectionOrder.indexOf("cover");
  const headerIdx = sectionOrder.indexOf("header");
  const isHeaderInsideCover =
    !!coverUrl && coverIdx !== -1 && headerIdx !== -1 && Math.abs(coverIdx - headerIdx) === 1;

  /* ------------------------------------------------------------------ */
  /*  Section Drag & Drop Handlers                                      */
  /* ------------------------------------------------------------------ */

  const handleSectionDragStart = (e, index) => {
    e.stopPropagation();
    setDraggedSectionIndex(index);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", `section-${index}`);
  };

  const handleSectionDragOver = (e, index) => {
    if (draggedSectionIndex === null) return;
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = "move";
    if (dragOverSectionIndex !== index) setDragOverSectionIndex(index);
  };

  const handleSectionDrop = (e, targetIndex) => {
    if (draggedSectionIndex === null) return;
    e.preventDefault();
    e.stopPropagation();
    if (draggedSectionIndex === targetIndex) {
      setDraggedSectionIndex(null);
      setDragOverSectionIndex(null);
      return;
    }
    setSectionOrder((prev) => {
      const next = [...prev];
      const [moved] = next.splice(draggedSectionIndex, 1);
      next.splice(targetIndex, 0, moved);
      return next;
    });
    setDraggedSectionIndex(null);
    setDragOverSectionIndex(null);
    showToast("Canvas section reordered!");
  };

  const handleSectionDragEnd = (e) => {
    e.stopPropagation();
    setDraggedSectionIndex(null);
    setDragOverSectionIndex(null);
  };

  /* ------------------------------------------------------------------ */
  /*  Question Block Drag & Drop Handlers                               */
  /* ------------------------------------------------------------------ */

  const handleBlockDragStart = (e, index) => {
    e.stopPropagation();
    setDraggedBlockIndex(index);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", `block-${index}`);
  };

  const handleBlockDragOver = (e, index) => {
    if (draggedBlockIndex === null) return;
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = "move";
    if (dragOverBlockIndex !== index) setDragOverBlockIndex(index);
  };

  const handleBlockDrop = (e, targetIndex) => {
    if (draggedBlockIndex === null) return;
    e.preventDefault();
    e.stopPropagation();
    if (draggedBlockIndex === targetIndex) {
      setDraggedBlockIndex(null);
      setDragOverBlockIndex(null);
      return;
    }
    setBlocks((prev) => {
      const next = [...prev];
      const [moved] = next.splice(draggedBlockIndex, 1);
      next.splice(targetIndex, 0, moved);
      return next;
    });
    setDraggedBlockIndex(null);
    setDragOverBlockIndex(null);
    showToast("Question reordered!");
  };

  const handleBlockDragEnd = (e) => {
    e.stopPropagation();
    setDraggedBlockIndex(null);
    setDragOverBlockIndex(null);
  };

  const handleInputDragStart = (e, blockId) => {
    e.stopPropagation();
    setDraggedInputBlockId(blockId);
    setDragOverInputBlockId(null);
    setDragOverInputPosition(null);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", `input-${blockId}`);
  };

  const handleInputDragOver = (e, blockId, position) => {
    if (draggedInputBlockId === null) return;
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = "move";
    setDragOverInputBlockId(blockId);
    setDragOverInputPosition(position);
  };

  const handleInputDrop = (e, blockId, position) => {
    if (draggedInputBlockId === null) return;
    e.preventDefault();
    e.stopPropagation();
    updateBlock(draggedInputBlockId, { inputPosition: position });
    setDraggedInputBlockId(null);
    setDragOverInputBlockId(null);
    setDragOverInputPosition(null);
    showToast(position === "front" ? "Input moved beside the question" : "Input moved below the question");
  };

  const handleInputDragEnd = (e) => {
    e.stopPropagation();
    setDraggedInputBlockId(null);
    setDragOverInputBlockId(null);
    setDragOverInputPosition(null);
  };

  /* ------------------------------------------------------------------ */
  /*  Handlers                                                          */
  /* ------------------------------------------------------------------ */

  const handleTitleChange = (e) => {
    const val = e.target.value;
    setTitle(val);
    if (val.includes("/")) {
      const parts = val.split("/");
      setSlashQuery(parts[parts.length - 1] || "");
      setShowSlashMenu(true);
    } else {
      setShowSlashMenu(false);
    }
  };

  const handleStartFromScratch = () => {
    setShowStarterCards(false);
    showToast("Blank canvas ready. Type '/' or click '+ Add question'.");
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const raw = evt.target.result;
        let parsed = [];
        if (file.name.endsWith(".json")) {
          const json = JSON.parse(raw);
          parsed = Array.isArray(json.blocks) ? json.blocks : Array.isArray(json) ? json : [];
        } else {
          const lines = String(raw).split("\n").filter((l) => l.trim().length > 0);
          parsed = lines.map((line, idx) => ({
            id: Date.now() + idx,
            type: idx === 1 ? "email" : "text",
            label: line.replace(/,/g, " ").trim(),
            required: false
          }));
        }
        setBlocks(
          parsed.length > 0
            ? parsed
            : [{ id: Date.now(), type: "text", label: "Imported Question 1", required: true }]
        );
        setShowStarterCards(false);
        showToast(`Imported ${parsed.length || 1} field(s) from ${file.name}`);
      } catch (err) {
        alert("Couldn't parse that file. Starting with a blank canvas instead.");
        handleStartFromScratch();
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleLogoFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      setLogoUrl(await fileToDataUrl(file, 512, "image/png"));
      showToast("Logo updated");
    } catch {
      showToast("Couldn't read that logo image");
    }
  };

  const handleCoverFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      setCoverUrl(await fileToDataUrl(file, 1920, "image/jpeg", 0.82));
      showToast("Cover banner updated");
    } catch {
      showToast("Couldn't read that cover image");
    }
  };

  const addBlock = (type) => {
    const defaultLabels = {
      text: "Short text question",
      email: "Email address",
      textarea: "Detailed response question...",
      number: "Numeric input field...",
      phone: "Phone number...",
      select: "Select option dropdown...",
      checkbox: "Select all that apply...",
      multiple_choice: "Choose one option...",
      rating: "Satisfaction rating score...",
      date: "Select date...",
      time: "Select a time...",
      url: "Website or profile link...",
      file: "Upload a file...",
      image: "Upload an image...",
      legal: "I agree to the terms and conditions",
      social: "Social links",
      heading: "Section Header Title"
    };
    const block = {
      id: Date.now(),
      type,
      inputPosition: "bottom",
      label: defaultLabels[type] || "New question",
      required: type !== "heading",
      options:
        type === "social"
          ? DEFAULT_SOCIAL_OPTIONS.map((option) => ({ ...option }))
          : type === "select" || type === "checkbox" || type === "multiple_choice"
          ? [
              { value: "Option 1", brand: null },
              { value: "Option 2", brand: null },
              { value: "Option 3", brand: null }
            ]
          : undefined
    };
    setBlocks((prev) => [...prev, block]);
    setShowStarterCards(false);
    setShowBlockPicker(false);
  };

  const executeSlashCommand = (type) => {
    setShowSlashMenu(false);
    setTitle((prev) => prev.replace(/\/[^/]*$/, "").trim());
    addBlock(type);
    showToast(`Inserted ${type} field via command!`);
  };

  const updateBlock = (id, patch) =>
    setBlocks((prev) => prev.map((b) => (b.id === id ? { ...b, ...patch } : b)));

  const changeBlockType = (blockId, type) => {
    const supportsOptions = type === "select" || type === "checkbox" || type === "multiple_choice";
    setBlocks((prev) =>
      prev.map((block) =>
        block.id === blockId
          ? {
              ...block,
              type,
              required: type === "heading" ? false : block.required,
              options:
                type === "social"
                  ? block.options?.[0]?.network
                    ? block.options
                    : DEFAULT_SOCIAL_OPTIONS.map((option) => ({ ...option }))
                  : supportsOptions
                  ? block.options?.length
                    ? block.options
                    : [
                        { value: "Option 1", brand: null },
                        { value: "Option 2", brand: null },
                        { value: "Option 3", brand: null }
                      ]
                  : undefined
            }
          : block
      )
    );
    setOpenTypePickerBlockId(null);
    showToast("Question type updated");
  };

  const removeBlock = (id) => setBlocks((prev) => prev.filter((b) => b.id !== id));

  const duplicateBlock = (block) => {
    const duplicated = { ...block, id: Date.now(), label: `${block.label} (Copy)` };
    setBlocks((prev) => {
      const idx = prev.findIndex((b) => b.id === block.id);
      const next = [...prev];
      next.splice(idx + 1, 0, duplicated);
      return next;
    });
  };

  const moveBlock = (index, direction) => {
    setBlocks((prev) => {
      const next = [...prev];
      const target = direction === "up" ? index - 1 : index + 1;
      if (target < 0 || target >= next.length) return prev;
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return next;
    });
  };

  const addOption = (id) =>
    setBlocks((prev) =>
      prev.map((b) =>
        b.id === id
          ? { ...b, options: [...(b.options || []), { value: `Option ${(b.options?.length || 0) + 1}`, brand: null }] }
          : b
      )
    );

  const updateOption = (id, idx, val) =>
    setBlocks((prev) =>
      prev.map((b) => {
        if (b.id !== id) return b;
        const opts = [...(b.options || [])];
        opts[idx] = { ...opts[idx], value: val };
        return { ...b, options: opts };
      })
    );

  const updateOptionBrand = (id, idx, brand) =>
    setBlocks((prev) =>
      prev.map((b) => {
        if (b.id !== id) return b;
        const opts = [...(b.options || [])];
        const selectedBrand = OPTION_BRAND_CHOICES.find((item) => item.key === brand);
        opts[idx] = {
          ...opts[idx],
          brand,
          ...(selectedBrand?.domain ? { value: selectedBrand.domain } : {})
        };
        return { ...b, options: opts };
      })
    );

  const updateSocialOption = (id, idx, patch) =>
    setBlocks((prev) =>
      prev.map((block) => {
        if (block.id !== id) return block;
        const options = [...(block.options || [])];
        options[idx] = { ...options[idx], ...patch };
        return { ...block, options };
      })
    );

  const addSocialOption = (id) =>
    setBlocks((prev) =>
      prev.map((block) =>
        block.id === id
          ? {
              ...block,
              options: [
                ...(block.options || []),
                {
                  network: "website",
                  label: "Website",
                  value: ""
                }
              ]
            }
          : block
      )
    );

  const removeOption = (id, idx) =>
    setBlocks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, options: (b.options || []).filter((_, i) => i !== idx) } : b))
    );

  const handlePublish = async () => {
    const currentButtonBg = theme.buttonBg;
    const isOldOrangeOrAmber =
      !currentButtonBg ||
      currentButtonBg === "#ea580c" ||
      currentButtonBg === "#f97316" ||
      currentButtonBg === "#f59e0b" ||
      currentButtonBg === "#d97706" ||
      currentButtonBg === "orange" ||
      currentButtonBg === "amber";

    const finalButtonBg = isOldOrangeOrAmber ? "#2d5bff" : currentButtonBg;

    const payload = {
      category: category || "Creators",
      title: title.trim() || "Untitled Form",
      subtitle: description || "Custom template created via builder",
      creator: "Admin",
      imageUrl: coverUrl || FALLBACK_COVER,
      coverUrl: coverUrl || "",
      logoUrl: logoUrl || "",
      description: description || "",
      buttonText: buttonText || "Submit",
      styles: {
        ...theme,
        buttonBg: finalButtonBg,
        textColor: effectiveText,
        inputBg,
        coverPositionY
      },
      blocks,
      status: "published"
    };

    try {
      const saved = existingTemplate?._id || existingTemplate?.id
        ? await api.admin.updateTemplate(existingTemplate._id || existingTemplate.id, payload)
        : await api.admin.createTemplate(payload);
      const template = saved.template;
      showToast("Template published to catalog!");
      setTimeout(() => navigate("/admin/templates", { state: { savedTemplate: template, timestamp: Date.now() } }), 600);
    } catch (error) {
      showToast(error.message || "Could not save template.");
    }
  };

  const filteredSlashCommands = BLOCK_TYPES.filter((cmd) =>
    cmd.label.toLowerCase().includes(slashQuery.toLowerCase())
  );

  /* ------------------------------------------------------------------ */
  /*  Shared renderers                                                  */
  /* ------------------------------------------------------------------ */

  const container = (isMobile, editable, extraStyle = {}) =>
    editable
      ? { className: "mx-auto w-full px-4 sm:px-6", style: { maxWidth: t.pageWidth, ...extraStyle } }
      : {
          className: "mx-auto w-full",
          style: { maxWidth: t.pageWidth, padding: `0 ${isMobile ? 16 : 24}px`, ...extraStyle }
        };

  const logoBox = (isMobile, onDarkCover) => ({
    width: isMobile ? Math.min(t.logoWidth, 64) : t.logoWidth,
    height: isMobile ? Math.min(t.logoHeight, 64) : t.logoHeight,
    borderRadius: t.logoRadius,
    backgroundColor: onDarkCover ? "#ffffff" : cardBg
  });

  const renderLogoImage = (isMobile, editable, onDarkCover) => (
    <div className="relative group/logo shrink-0">
      <div
        className={`relative overflow-hidden shadow-xl border-2 shrink-0 ${
          onDarkCover ? "border-white/90" : "border-slate-200"
        }`}
        style={{ ...logoBox(isMobile, onDarkCover), borderColor: onDarkCover ? undefined : cardBorder }}
      >
        <img src={logoUrl} alt="Logo" className="w-full h-full object-cover block" />

        {editable && (
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/logo:opacity-100 flex items-center justify-center transition-all duration-150 z-20">
            <button
              type="button"
              onClick={() => setLogoUrl("")}
              className="p-1.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white shadow-lg cursor-pointer transition transform hover:scale-110"
              title="Remove logo"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );

  const renderCoverContent = (isMobile, editable) => {
    const c = container(isMobile, editable);
    const centered = pos === "center";

    const logoElement = logoUrl ? renderLogoImage(isMobile, editable, true) : null;

    const textElement = isHeaderInsideCover ? (
      <div className={`flex-1 min-w-0 text-white ${centered ? "text-center" : "text-left"}`}>
        {editable ? (
          <textarea
            rows={1}
            value={title}
            onChange={(e) => {
              handleTitleChange(e);
              e.target.style.height = "auto";
              e.target.style.height = `${e.target.scrollHeight}px`;
            }}
            ref={(el) => {
              if (el) {
                el.style.height = "auto";
                el.style.height = `${el.scrollHeight}px`;
              }
            }}
            placeholder="Untitled Form (type '/' for commands)"
            className={`block w-full text-2xl sm:text-4xl font-extrabold tracking-tight bg-transparent border-none outline-none focus:outline-none focus:ring-0 placeholder:text-white/50 p-0 text-white drop-shadow-md resize-none overflow-hidden leading-tight ${
              centered ? "text-center" : "text-left"
            }`}
            style={{
              wordBreak: "break-word",
              overflowWrap: "break-word"
            }}
          />
        ) : (
          <h1
            style={{
              fontSize: isMobile ? 24 : 36,
              lineHeight: isMobile ? "32px" : "42px",
              fontWeight: 800,
              letterSpacing: "-0.025em",
              margin: 0,
              wordBreak: "break-word",
              overflowWrap: "break-word"
            }}
            className="drop-shadow-md"
          >
            {title || "Untitled Form"}
          </h1>
        )}
        <p
          className="font-medium text-slate-200 drop-shadow-sm opacity-95 leading-relaxed"
          style={{
            fontSize: isMobile ? 12 : 14,
            marginTop: 6,
            wordBreak: "break-word",
            overflowWrap: "break-word"
          }}
        >
          {description || "Give your form a clear title to identify submissions. Type / for commands."}
        </p>
      </div>
    ) : null;

    let inner;
    if (centered) {
      inner = (
        <div className="flex flex-col items-center text-center" style={{ gap: 12 }}>
          {logoElement}
          {textElement}
        </div>
      );
    } else if (pos === "bottom-right") {
      inner = (
        <div className="flex items-end justify-between" style={{ gap: isMobile ? 12 : 20 }}>
          {textElement}
          {logoElement}
        </div>
      );
    } else {
      inner = (
        <div className="flex items-end" style={{ gap: isMobile ? 12 : 20 }}>
          {logoElement}
          {textElement}
        </div>
      );
    }

    return (
      <div className={`${c.className} relative z-10`} style={c.style}>
        {inner}
      </div>
    );
  };

  const renderCover = (isMobile, editable) => {
    const padY = isMobile ? 28 : 40;
    const posY = editable && isRepositioningCover ? tempCoverPositionY : coverPositionY;

    return (
      <div
        className="relative w-full bg-slate-900 overflow-hidden flex flex-col justify-end"
        style={{
          minHeight: isMobile ? Math.min(t.coverHeight, 240) : t.coverHeight,
          padding: `${padY}px 0`
        }}
      >
        <img
          src={coverUrl}
          alt="Cover"
          className="absolute inset-0 w-full h-full object-cover block pointer-events-none"
          style={{ objectPosition: `center ${posY}%` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 pointer-events-none" />

        {editable && (
          <div className="absolute top-4 left-4 sm:left-6 flex items-center gap-2 opacity-0 group-hover/section:opacity-100 transition-opacity duration-150 z-30">
            <div
              draggable={true}
              onDragStart={(e) => handleSectionDragStart(e, coverIdx)}
              onDragEnd={handleSectionDragEnd}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/85 border border-white/25 text-white hover:text-primary-400 text-xs font-bold tracking-wider uppercase cursor-grab active:cursor-grabbing select-none shadow-lg"
              title="Drag to reposition cover section"
            >
              <GripVertical className="w-4 h-4 text-primary-400" />
              <span>Cover Banner</span>
            </div>

            {isHeaderInsideCover && (
              <div
                draggable={true}
                onDragStart={(e) => handleSectionDragStart(e, headerIdx)}
                onDragEnd={handleSectionDragEnd}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/85 border border-white/25 text-white hover:text-primary-400 text-xs font-bold tracking-wider uppercase cursor-grab active:cursor-grabbing select-none shadow-lg"
                title="Drag to move header outside cover page"
              >
                <GripVertical className="w-4 h-4 text-primary-400" />
                <span>Header & Title</span>
              </div>
            )}
          </div>
        )}

        {renderCoverContent(isMobile, editable)}

        {editable && !isRepositioningCover && (
          <div className="absolute top-4 right-4 sm:right-6 flex items-center gap-2 opacity-0 group-hover/section:opacity-100 transition-opacity duration-150 z-30">
            <button
              type="button"
              onClick={() => {
                setTempCoverPositionY(coverPositionY);
                setIsRepositioningCover(true);
              }}
              className="px-3 py-1.5 rounded-lg bg-black/70 text-white text-xs font-semibold hover:bg-black/90 transition cursor-pointer flex items-center gap-1.5 shadow-md"
            >
              <Move className="w-3.5 h-3.5" /> Reposition
            </button>
            <button
              type="button"
              onClick={() => coverInputRef.current?.click()}
              className="px-3 py-1.5 rounded-lg bg-black/70 text-white text-xs font-semibold hover:bg-black/90 transition cursor-pointer flex items-center gap-1.5 shadow-md"
            >
              <Upload className="w-3.5 h-3.5" /> Change
            </button>
            <button
              type="button"
              onClick={() => setCoverUrl("")}
              className="px-3 py-1.5 rounded-lg bg-rose-600/90 text-white text-xs font-semibold hover:bg-rose-700 transition cursor-pointer shadow-md"
            >
              Remove
            </button>
          </div>
        )}

        {editable && isRepositioningCover && (
          <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-between p-4 z-40">
            <div className="w-full max-w-xl flex items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-lg bg-black/70 text-white text-xs font-semibold shadow-md flex items-center gap-1.5">
                <Move className="w-3.5 h-3.5 text-primary-400" /> Adjust image position
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCoverPositionY(tempCoverPositionY);
                    setIsRepositioningCover(false);
                    showToast("Cover position saved");
                  }}
                  className="px-3 py-1.5 rounded-lg bg-white text-slate-900 text-xs font-bold shadow-md hover:bg-slate-100 transition cursor-pointer"
                >
                  Save position
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTempCoverPositionY(coverPositionY);
                    setIsRepositioningCover(false);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-black/60 text-white text-xs font-semibold shadow-md hover:bg-black/80 transition cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>

            <div className="w-full max-w-xs bg-black/60 px-4 py-2 rounded-xl flex items-center gap-3 shadow-lg">
              <span className="text-[10px] text-slate-300 font-semibold uppercase">Vertical</span>
              <input
                type="range"
                min="0"
                max="100"
                value={tempCoverPositionY}
                onChange={(e) => setTempCoverPositionY(Number(e.target.value))}
                className="w-full accent-primary-500 cursor-pointer h-1.5 bg-slate-700 rounded-lg"
              />
              <span className="text-[10px] text-primary-400 font-mono w-8 text-right">{tempCoverPositionY}%</span>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderStandaloneLogo = (isMobile, editable) => {
    const c = container(isMobile, editable);
    const justify = pos === "center" ? "center" : pos === "bottom-right" ? "flex-end" : "flex-start";
    return (
      <div className={c.className} style={c.style}>
        <div style={{ display: "flex", justifyContent: justify, paddingTop: 24 }}>
          {renderLogoImage(isMobile, editable, false)}
        </div>
      </div>
    );
  };

  const renderHeader = (isMobile, editable) => {
    const c = container(isMobile, editable);
    const align = !coverUrl && pos === "center" ? "center" : "left";

    if (!editable) {
      return (
        <div className={c.className} style={c.style}>
          <div style={{ padding: "20px 0 8px", textAlign: align }}>
            <h1
              style={{
                fontSize: isMobile ? 24 : 36,
                lineHeight: isMobile ? "32px" : "42px",
                fontWeight: 800,
                letterSpacing: "-0.025em",
                margin: 0,
                wordBreak: "break-word",
                overflowWrap: "break-word"
              }}
            >
              {title || "Untitled Form"}
            </h1>
            <p
              style={{
                fontSize: isMobile ? 12 : 14,
                marginTop: 6,
                opacity: 0.7,
                fontWeight: 500,
                wordBreak: "break-word",
                overflowWrap: "break-word"
              }}
            >
              {description}
            </p>
          </div>
        </div>
      );
    }

    return (
      <div className={`${c.className} relative`} style={c.style}>
        <div className="group/header relative py-4" style={{ textAlign: align }}>
          <div
            draggable={true}
            onDragStart={(e) => handleSectionDragStart(e, headerIdx)}
            onDragEnd={handleSectionDragEnd}
            className="absolute top-0 left-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 text-white hover:text-primary-400 text-[10px] font-bold tracking-wider uppercase cursor-grab active:cursor-grabbing select-none shadow-xs opacity-0 group-hover/header:opacity-100 transition-opacity z-20"
            title="Drag to reposition header section"
          >
            <GripVertical className="w-3.5 h-3.5 text-primary-400" />
            <span>Header & Title</span>
          </div>

          {!coverUrl && (
            <div className={`flex gap-3 mb-2 ${align === "center" ? "justify-center" : "justify-start"}`}>
              <button
                type="button"
                onClick={() => coverInputRef.current?.click()}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-primary-600 transition cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" /> Add Cover Banner
              </button>
              {!logoUrl && (
                <button
                  type="button"
                  onClick={() => logoInputRef.current?.click()}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-primary-600 transition cursor-pointer"
                >
                  <ImageIcon className="w-3.5 h-3.5" /> Add Logo
                </button>
              )}
            </div>
          )}

          <textarea
            rows={1}
            value={title}
            onChange={(e) => {
              handleTitleChange(e);
              e.target.style.height = "auto";
              e.target.style.height = `${e.target.scrollHeight}px`;
            }}
            ref={(el) => {
              if (el) {
                el.style.height = "auto";
                el.style.height = `${el.scrollHeight}px`;
              }
            }}
            placeholder="Untitled Form (type '/' for commands)"
            style={{
              color: effectiveText,
              textAlign: align,
              wordBreak: "break-word",
              overflowWrap: "break-word"
            }}
            className="block w-full text-2xl sm:text-4xl font-extrabold tracking-tight bg-transparent border-none outline-none focus:outline-none focus:ring-0 placeholder:text-slate-400 placeholder:opacity-40 p-0 resize-none overflow-hidden leading-tight"
          />
          <p
            className="text-xs sm:text-sm font-medium mt-1.5 leading-relaxed"
            style={{
              color: isDark ? "#94a3b8" : "#64748b",
              wordBreak: "break-word",
              overflowWrap: "break-word"
            }}
          >
            {description || "Give your form a clear title to identify submissions. Type / for commands."}
          </p>
        </div>
      </div>
    );
  };

  /* ------------------------------------------------------------------ */
  /*  Render                                                            */
  /* ------------------------------------------------------------------ */

  const blocksContainer = container(false, true);

  return (
    <div
      onClick={() => {
        setShowBlockPicker(false);
        setShowSlashMenu(false);
        setOpenTypePickerBlockId(null);
        setOpenActionBlockId(null);
      }}
      className="w-full min-h-screen flex flex-col transition-colors duration-200 overflow-x-hidden"
      style={{
        backgroundColor: effectiveBg,
        color: effectiveText,
        fontFamily: fontFamilyFor(theme.font)
      }}
    >
      {/* HEADER */}
      <header
        className="sticky top-0 z-40 w-full px-3 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2 transition-colors duration-200"
        style={{
          backgroundColor: isDark ? "#0f172a" : "#ffffff",
          borderColor: isDark ? "#1e293b" : "#f1f5f9",
          borderBottomWidth: "1px",
          borderBottomStyle: "solid"
        }}
      >
        <div className="flex items-center gap-3 min-w-0 flex-1 mr-4">
          <button
            onClick={handleBack}
            className={`w-8 h-8 rounded-full border flex items-center justify-center transition cursor-pointer shrink-0 ${
              isDark
                ? "border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-200"
                : "border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
            }`}
            title="Back to Templates"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <span
            className="font-bold text-sm sm:text-base truncate max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl"
            style={{ color: effectiveText }}
            title={title || "Untitled Form"}
          >
            {title || "Untitled Form"}
          </span>
        </div>

        <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowCustomize(true)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-semibold transition cursor-pointer ${
              isDark
                ? "border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200"
                : "border-slate-200 bg-white text-slate-700 hover:text-primary-600 hover:border-primary-300 hover:bg-primary-50/50"
            }`}
          >
            <Palette className="w-3.5 h-3.5 text-primary-500" />
            <span className="hidden sm:inline">Customize</span>
          </button>

          <button
            type="button"
            onClick={() => setShowSettings(true)}
            className={`w-8 h-8 rounded-full border flex items-center justify-center transition cursor-pointer ${
              isDark
                ? "border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200"
                : "border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
            }`}
            title="Form settings"
          >
            <Settings className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setShowPreview(true)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-semibold transition cursor-pointer ${
              isDark
                ? "border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200"
                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Eye className="w-3.5 h-3.5 text-slate-400" />
            <span className="hidden sm:inline">Preview</span>
          </button>

          <button
            type="button"
            onClick={handlePublish}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold text-white bg-primary-500 hover:bg-primary-600 active:scale-95 shadow-sm shadow-primary-500/25 transition cursor-pointer"
          >
            <span className="hidden sm:inline">Publish</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {toast && (
        <div className="fixed top-16 right-6 z-[70] px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-medium shadow-lg animate-in fade-in">
          {toast}
        </div>
      )}

      {/* SLASH COMMAND MENU */}
      {showSlashMenu && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="fixed top-20 left-1/2 -translate-x-1/2 w-72 rounded-2xl shadow-2xl border p-2 z-50 text-left animate-in fade-in zoom-in-95 space-y-1"
          style={{ backgroundColor: cardBg, borderColor: cardBorder, color: effectiveText }}
        >
          <div
            className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider border-b flex items-center gap-1.5 text-slate-400"
            style={{ borderColor: isDark ? "#334155" : "#f1f5f9" }}
          >
            <Command className="w-3.5 h-3.5 text-primary-600" />
            <span>Insert Component</span>
          </div>
          <div className="max-h-56 overflow-y-auto space-y-0.5">
            {filteredSlashCommands.length === 0 && (
              <div className="px-3 py-3 text-[11px] text-slate-400">No matching components.</div>
            )}
            {filteredSlashCommands.map((cmd) => {
              const CmdIcon = cmd.icon;
              return (
                <button
                  key={cmd.type}
                  type="button"
                  onClick={() => executeSlashCommand(cmd.type)}
                  className={`w-full text-left px-3 py-2 rounded-xl flex items-center gap-2.5 transition cursor-pointer text-xs ${
                    isDark ? "hover:bg-slate-700/60 text-slate-200" : "hover:bg-primary-50 hover:text-primary-600 text-slate-800"
                  }`}
                >
                  <div className="w-6 h-6 rounded-lg bg-primary-500/10 text-primary-600 flex items-center justify-center shrink-0 border border-primary-500/20">
                    <CmdIcon className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="font-bold block">{cmd.label}</span>
                    <span className="text-[10px] text-slate-400">{cmd.desc}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* HIDDEN FILE INPUTS */}
      <input ref={coverInputRef} type="file" accept="image/*" onChange={handleCoverFile} className="hidden" />
      <input ref={logoInputRef} type="file" accept="image/*" onChange={handleLogoFile} className="hidden" />

      {/* MAIN CANVAS */}
      <main className="w-full flex-1 pb-6 transition-colors duration-200">
        <div className="w-full" style={{ fontSize: `${t.baseFontSize}px` }}>
          {sectionOrder.map((sectionId, sIdx) => {
            if (sectionId === "cover" && !coverUrl) return null;
            if (sectionId === "logo" && (!logoUrl || coverUrl)) return null;
            if (sectionId === "header" && isHeaderInsideCover) return null;

            const isDragged = draggedSectionIndex === sIdx;
            const isDropTarget =
              draggedSectionIndex !== null && dragOverSectionIndex === sIdx && draggedSectionIndex !== sIdx;

            return (
              <div
                key={sectionId}
                onDragOver={(e) => handleSectionDragOver(e, sIdx)}
                onDrop={(e) => handleSectionDrop(e, sIdx)}
                className={`group/section relative transition-all duration-200 ${
                  isDragged ? "opacity-30" : ""
                } ${isDropTarget ? "ring-2 ring-primary-400 ring-inset" : ""}`}
              >
                {sectionId === "cover" && renderCover(false, true)}
                {sectionId === "logo" && renderStandaloneLogo(false, true)}
                {sectionId === "header" && renderHeader(false, true)}

                {/* QUESTIONS AND CONTENT */}
                {sectionId === "blocks" && (
                  <div
                    className={`${blocksContainer.className} group/blocks relative space-y-3`}
                    style={{ ...blocksContainer.style, marginLeft: "auto", marginRight: "auto" }}
                  >
                    {showStarterCards && blocks.length === 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-md pt-2">
                        <div
                          onClick={handleStartFromScratch}
                          className="group rounded-2xl border p-5 shadow-xs transition-all duration-200 cursor-pointer flex flex-col justify-between space-y-5 hover:border-primary-500"
                          style={{ backgroundColor: cardBg, borderColor: cardBorder }}
                        >
                          <div className="w-9 h-9 rounded-xl bg-primary-500/10 text-primary-600 flex items-center justify-center border border-primary-500/20 group-hover:scale-105 transition">
                            <FileText className="w-4 h-4" />
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center justify-between">
                              <h3 className="text-sm font-bold group-hover:text-primary-600 transition" style={{ color: effectiveText }}>
                                Start from scratch
                              </h3>
                              <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition" />
                            </div>
                            <p className="text-[11px] text-slate-400">
                              Type <code className="text-primary-500 font-bold bg-primary-500/10 px-1 py-0.5 rounded">/</code> for commands
                            </p>
                          </div>
                        </div>

                        <div
                          onClick={() => importInputRef.current?.click()}
                          className="group rounded-2xl border p-5 shadow-xs transition-all duration-200 cursor-pointer flex flex-col justify-between space-y-5 hover:border-primary-500"
                          style={{ backgroundColor: cardBg, borderColor: cardBorder }}
                        >
                          <input
                            ref={importInputRef}
                            type="file"
                            accept=".json,.csv"
                            onChange={handleImportFile}
                            onClick={(e) => e.stopPropagation()}
                            className="hidden"
                          />
                          <div className="w-9 h-9 rounded-xl bg-primary-500/10 text-primary-600 flex items-center justify-center border border-primary-500/20 group-hover:scale-105 transition">
                            <Download className="w-4 h-4" />
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center justify-between">
                              <h3 className="text-sm font-bold group-hover:text-primary-600 transition" style={{ color: effectiveText }}>
                                Import Form
                              </h3>
                              <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition" />
                            </div>
                            <p className="text-[11px] text-slate-400">Load fields from JSON or CSV</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {blocks.length > 0 && (
                      <div className="space-y-4 pt-4">
                        {blocks.map((block, idx) => {
                          const IconComponent = BLOCK_ICONS[block.type] || Type;
                          const isBlockDragged = draggedBlockIndex === idx;
                          const isBlockTarget =
                            draggedBlockIndex !== null && dragOverBlockIndex === idx && draggedBlockIndex !== idx;

                          const isMultilineInput =
                            block.type === "textarea" || block.type === "social" || block.type === "select";

                          return (
                            <div
                              key={block.id}
                              onDragOver={(e) => handleBlockDragOver(e, idx)}
                              onDrop={(e) => handleBlockDrop(e, idx)}
                              className={`group min-w-0 rounded-2xl pt-10 px-4 pb-4 sm:pt-10 sm:px-5 sm:pb-5 transition-all relative overflow-visible flex ${
                                block.inputPosition === "front" ? "flex-col sm:flex-row sm:items-center" : "flex-col"
                              } gap-3 ${
                                isBlockDragged
                                  ? "opacity-30 scale-[0.99]"
                                  : isBlockTarget
                                  ? "ring-2 ring-primary-400 ring-inset"
                                  : ""
                              }`}
                              style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}
                            >
                              {/* Action controls */}
                              <div
                                data-question-action-controls
                                onClick={(e) => e.stopPropagation()}
                                className={`absolute left-3 top-3 z-20 flex items-center gap-0.5 transition-opacity duration-150 ${
                                  openActionBlockId === block.id
                                    ? "opacity-100 pointer-events-auto"
                                    : "opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:pointer-events-auto"
                                }`}
                              >
                                <button
                                  type="button"
                                  onClick={() => updateBlock(block.id, { required: !block.required })}
                                  className={`w-6 h-6 rounded-md flex items-center justify-center text-sm font-black transition cursor-pointer ${
                                    block.required
                                      ? "bg-rose-50 text-rose-600"
                                      : isDark
                                      ? "hover:bg-slate-800 text-slate-400 hover:text-white"
                                      : "hover:bg-slate-100 text-slate-400 hover:text-slate-800"
                                  }`}
                                  title={block.required ? "Required (click to make optional)" : "Optional (click to mark as required)"}
                                >
                                  *
                                </button>

                                <button
                                  type="button"
                                  onClick={() => duplicateBlock(block)}
                                  className={`p-1 rounded-md cursor-pointer ${
                                    isDark ? "hover:text-primary-400 hover:bg-slate-800 text-slate-400" : "hover:text-primary-600 hover:bg-primary-50 text-slate-500"
                                  }`}
                                  title="Duplicate question"
                                >
                                  <Copy className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              <div
                                data-question-action-controls
                                onClick={(e) => e.stopPropagation()}
                                className={`absolute right-3 top-3 z-20 flex items-center gap-0.5 transition-opacity duration-150 ${
                                  openActionBlockId === block.id
                                    ? "opacity-100 pointer-events-auto"
                                    : "opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:pointer-events-auto"
                                }`}
                              >
                                <button
                                  type="button"
                                  disabled={idx === 0}
                                  onClick={() => moveBlock(idx, "up")}
                                  className={`p-1 rounded-md disabled:opacity-30 cursor-pointer ${
                                    isDark ? "hover:text-white hover:bg-slate-800 text-slate-400" : "hover:text-slate-900 hover:bg-slate-100 text-slate-500"
                                  }`}
                                  title="Move Up"
                                >
                                  <ArrowUp className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  disabled={idx === blocks.length - 1}
                                  onClick={() => moveBlock(idx, "down")}
                                  className={`p-1 rounded-md disabled:opacity-30 cursor-pointer ${
                                    isDark ? "hover:text-white hover:bg-slate-800 text-slate-400" : "hover:text-slate-900 hover:bg-slate-100 text-slate-500"
                                  }`}
                                  title="Move Down"
                                >
                                  <ArrowDown className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => removeBlock(block.id)}
                                  className={`p-1 rounded-md cursor-pointer ${
                                    isDark ? "hover:text-rose-400 hover:bg-slate-800 text-slate-400" : "hover:text-rose-600 hover:bg-rose-50 text-slate-500"
                                  }`}
                                  title="Delete question"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              {draggedInputBlockId !== null && draggedInputBlockId === block.id && (
                                <div
                                  onDragOver={(e) => handleInputDragOver(e, block.id, "front")}
                                  onDrop={(e) => handleInputDrop(e, block.id, "front")}
                                  className={`order-first h-7 w-full rounded-lg border border-dashed flex items-center justify-center text-[10px] font-semibold transition sm:absolute sm:inset-x-12 sm:top-1 sm:z-10 ${
                                    dragOverInputBlockId === block.id && dragOverInputPosition === "front"
                                      ? "border-primary-500 bg-primary-100/80 text-primary-700"
                                      : "border-primary-300/70 bg-primary-50/50 text-primary-500"
                                  }`}
                                >
                                  Drop beside question
                                </div>
                              )}

                              {/* Question Prompt Header */}
                              <div className={`flex items-center gap-2 min-w-0 ${block.inputPosition === "front" ? "w-full sm:flex-1" : "flex-1"}`}>
                                <div
                                  draggable={true}
                                  onDragStart={(e) => handleBlockDragStart(e, idx)}
                                  onDragEnd={handleBlockDragEnd}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setOpenActionBlockId((current) => (current === block.id ? null : block.id));
                                  }}
                                  data-question-drag-handle
                                  aria-expanded={openActionBlockId === block.id}
                                  className={`cursor-grab active:cursor-grabbing p-1 -ml-1 rounded-md transition shrink-0 ${
                                    openActionBlockId === block.id
                                      ? "text-primary-600 bg-primary-50/30"
                                      : "text-slate-400 hover:text-primary-500 hover:bg-primary-50/20"
                                  }`}
                                  title="Drag to reorder question"
                                >
                                  <GripVertical className="w-4 h-4" />
                                </div>

                                <div className="relative shrink-0">
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setOpenTypePickerBlockId((current) => (current === block.id ? null : block.id));
                                    }}
                                    className="w-7 h-7 rounded-lg bg-primary-500/10 text-primary-600 flex items-center justify-center border border-primary-500/20 hover:bg-primary-500/20 hover:border-primary-400 transition cursor-pointer"
                                    title="Change question type"
                                    aria-label={`Change ${block.label || "question"} type`}
                                  >
                                    <IconComponent className="w-3.5 h-3.5" />
                                  </button>

                                  {openTypePickerBlockId === block.id && (
                                    <div
                                      onClick={(e) => e.stopPropagation()}
                                      className="absolute left-0 top-9 z-50 w-64 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl grid grid-cols-2 gap-1"
                                    >
                                      {BLOCK_TYPES.map((item) => {
                                        const ItemIcon = item.icon;
                                        const selected = block.type === item.type;
                                        return (
                                          <button
                                            key={item.type}
                                            type="button"
                                            onClick={() => changeBlockType(block.id, item.type)}
                                            className={`flex items-center gap-2 rounded-lg px-2 py-2 text-left text-[10px] font-semibold transition cursor-pointer ${
                                              selected ? "bg-primary-50 text-primary-600" : "text-slate-700 hover:bg-slate-50 hover:text-primary-600"
                                            }`}
                                          >
                                            <ItemIcon className="w-3.5 h-3.5 shrink-0" />
                                            <span className="truncate">{item.label}</span>
                                          </button>
                                        );
                                      })}
                                    </div>
                                  )}
                                </div>

                                <input
                                  type="text"
                                  value={block.label}
                                  onChange={(e) => updateBlock(block.id, { label: e.target.value })}
                                  className="w-full font-bold text-xs sm:text-sm bg-transparent outline-none px-2 py-1 rounded transition truncate"
                                  style={{ color: effectiveText }}
                                  placeholder="Type question prompt..."
                                />

                                {block.required && (
                                  <span className="text-rose-500 font-bold text-sm shrink-0 leading-none select-none" title="Required question">
                                    *
                                  </span>
                                )}
                              </div>

                              {/* Input Area */}
                              <div className={`flex items-start gap-2 min-w-0 ${block.inputPosition === "front" ? "w-full sm:flex-[0_1_52%]" : "w-full"}`}>
                                <div
                                  draggable
                                  onDragStart={(e) => handleInputDragStart(e, block.id)}
                                  onDragEnd={handleInputDragEnd}
                                  className="mt-2 shrink-0 cursor-grab active:cursor-grabbing rounded-md p-1 text-slate-300 hover:bg-primary-50 hover:text-primary-500 transition"
                                  title="Drag input beside or below the question"
                                  aria-label="Drag input beside or below the question"
                                >
                                  <GripVertical className="w-3.5 h-3.5" />
                                </div>
                                <div className="relative min-w-0 max-w-full flex-1">
                                {block.type === "social" ? (
                                  <div className="space-y-2">
                                    <div className="space-y-1.5">
                                      {block.options?.map((option, oIdx) => {
                                        const net = SOCIAL_NETWORKS.find((item) => item.key === option.network) || SOCIAL_NETWORKS[0];
                                        return (
                                        <div key={oIdx} className="flex items-center gap-2">
                                          <SocialNetworkPicker
                                            network={option.network}
                                            onSelect={(key) => {
                                              const nextNet = SOCIAL_NETWORKS.find((item) => item.key === key) || SOCIAL_NETWORKS[0];
                                              updateSocialOption(block.id, oIdx, { network: nextNet.key, label: nextNet.label });
                                            }}
                                          />
                                          <input
                                            type="url"
                                            value={option.value || ""}
                                            onChange={(e) => updateSocialOption(block.id, oIdx, { value: e.target.value })}
                                            placeholder={net.placeholder}
                                            className="flex-1 min-w-0 px-3 py-1.5 text-xs font-medium outline-none border focus:border-primary-500"
                                            style={{
                                              backgroundColor: inputBg,
                                              color: effectiveText,
                                              borderColor: inputBorder,
                                              borderRadius: `${t.inputBorderRadius}px`,
                                              height: `${t.inputHeight}px`
                                            }}
                                          />
                                          <button
                                            type="button"
                                            onClick={() => removeOption(block.id, oIdx)}
                                            className="text-slate-400 hover:text-rose-500 p-1 cursor-pointer"
                                            title="Remove social link"
                                          >
                                            <X className="w-3.5 h-3.5" />
                                          </button>
                                        </div>
                                        );
                                      })}
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => addSocialOption(block.id)}
                                      className="mt-1 text-[11px] font-bold text-primary-500 hover:text-primary-600 flex items-center gap-1 cursor-pointer"
                                    >
                                      <Plus className="w-3.5 h-3.5" /> Add Link
                                    </button>
                                  </div>
                                ) : block.type === "select" || block.type === "checkbox" || block.type === "multiple_choice" ? (
                                  <div className="space-y-2">
                                    <div className="space-y-1.5">
                                      {block.options?.map((opt, oIdx) => (
                                        <div key={oIdx} className="flex items-center gap-2">
                                          <BrandOptionPicker brand={opt?.brand} onSelect={(brand) => updateOptionBrand(block.id, oIdx, brand)} />
                                          <input
                                            type="text"
                                            value={opt?.value ?? ""}
                                            onChange={(e) => updateOption(block.id, oIdx, e.target.value)}
                                            placeholder="Option text..."
                                            className="flex-1 min-w-0 px-3 py-1.5 text-xs font-medium outline-none border focus:border-primary-500"
                                            style={{
                                              backgroundColor: inputBg,
                                              color: effectiveText,
                                              borderColor: inputBorder,
                                              borderRadius: `${t.inputBorderRadius}px`,
                                              height: `${t.inputHeight}px`
                                            }}
                                          />
                                          <button
                                            type="button"
                                            onClick={() => removeOption(block.id, oIdx)}
                                            className="text-slate-400 hover:text-rose-500 p-1 cursor-pointer"
                                          >
                                            <X className="w-3.5 h-3.5" />
                                          </button>
                                        </div>
                                      ))}
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => addOption(block.id)}
                                      className="mt-1 text-[11px] font-bold text-primary-500 hover:text-primary-600 flex items-center gap-1 cursor-pointer"
                                    >
                                      <Plus className="w-3.5 h-3.5" /> Add Option
                                    </button>
                                  </div>
                                ) : block.type === "file" || block.type === "image" ? (
                                  <div
                                    className="w-full px-3 text-xs border flex items-center gap-2"
                                    style={{
                                      backgroundColor: inputBg,
                                      color: theme.inputPlaceholder || (isDark ? "#64748b" : "#94a3b8"),
                                      borderColor: inputBorder,
                                      borderWidth: `${t.inputBorderWidth}px`,
                                      borderRadius: `${t.inputBorderRadius}px`,
                                      height: `${t.inputHeight}px`,
                                      boxSizing: "border-box"
                                    }}
                                  >
                                    {block.type === "image" ? <ImageIcon className="w-4 h-4 text-primary-500 shrink-0" /> : <FileUp className="w-4 h-4 text-primary-500 shrink-0" />}
                                    <span className="truncate">{block.type === "image" ? "Choose an image to upload..." : "Choose a file to upload..."}</span>
                                  </div>
                                ) : block.type === "textarea" ? (
                                  <div
                                    className="w-full px-3 py-2.5 text-xs border"
                                    style={{
                                      backgroundColor: inputBg,
                                      color: theme.inputPlaceholder || (isDark ? "#64748b" : "#94a3b8"),
                                      borderColor: inputBorder,
                                      borderWidth: `${t.inputBorderWidth}px`,
                                      borderRadius: `${t.inputBorderRadius}px`,
                                      minHeight: `${Math.max(t.inputHeight * 2.2, 90)}px`,
                                      boxSizing: "border-box"
                                    }}
                                  >
                                    Long response text area...
                                  </div>
                                ) : block.type === "legal" ? (
                                  <div className="flex items-center gap-2 text-xs text-slate-500">
                                    <input type="checkbox" disabled style={{ accentColor: theme.accent }} />
                                    <span>I agree to the terms and conditions</span>
                                  </div>
                                ) : block.type === "rating" ? (
                                  <div className="flex gap-2 py-1">
                                    {[1, 2, 3, 4, 5].map((s) => (
                                      <Star key={s} className="w-5 h-5" style={{ fill: theme.accent, color: theme.accent }} />
                                    ))}
                                  </div>
                                ) : block.type === "heading" ? (
                                  <div
                                    className="border-b pb-1 text-xs italic"
                                    style={{ borderColor: cardBorder, color: "#94a3b8" }}
                                  >
                                    Section heading divider
                                  </div>
                                ) : (
                                  <div
                                    className="px-3 text-xs border flex items-center"
                                    style={{
                                      backgroundColor: inputBg,
                                      color: theme.inputPlaceholder || (isDark ? "#64748b" : "#94a3b8"),
                                      borderColor: inputBorder,
                                      borderWidth: `${t.inputBorderWidth}px`,
                                      borderRadius: `${t.inputBorderRadius}px`,
                                      height: `${t.inputHeight}px`,
                                      width: "100%",
                                      maxWidth: "100%",
                                      minWidth: 0,
                                      boxSizing: "border-box"
                                    }}
                                  >
                                    {block.type === "email"
                                      ? "name@example.com"
                                      : block.type === "phone"
                                      ? "+1 (555) 000-0000"
                                      : block.type === "date"
                                      ? "YYYY-MM-DD"
                                      : block.type === "number"
                                      ? "12345"
                                      : block.type === "url"
                                      ? "https://example.com"
                                      : block.type === "time"
                                      ? "12:00 PM"
                                      : "Short answer text..."}
                                  </div>
                                )}
                                </div>
                              </div>

                              {draggedInputBlockId !== null && draggedInputBlockId === block.id && (
                                <div
                                  onDragOver={(e) => handleInputDragOver(e, block.id, "bottom")}
                                  onDrop={(e) => handleInputDrop(e, block.id, "bottom")}
                                  className={`${block.inputPosition === "front" ? "absolute left-3 right-3 bottom-2" : "order-last w-full"} h-7 rounded-lg border border-dashed flex items-center justify-center text-[10px] font-semibold transition ${
                                    dragOverInputBlockId === block.id && dragOverInputPosition === "bottom"
                                      ? "border-primary-500 bg-primary-100/80 text-primary-700"
                                      : "border-primary-300/70 bg-primary-50/50 text-primary-500"
                                  }`}
                                >
                                  Drop below question
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-3 pb-16 relative">
                      <div className="relative">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setShowBlockPicker(!showBlockPicker);
                          }}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-primary-500 hover:bg-primary-600 text-white active:scale-95 transition cursor-pointer shadow-sm shadow-primary-500/25"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Add question</span>
                        </button>

                        {showBlockPicker && (
                          <div
                            onClick={(e) => e.stopPropagation()}
                            className="absolute left-0 bottom-12 w-80 rounded-2xl shadow-2xl border p-2 z-50 grid grid-cols-2 gap-1 animate-in fade-in"
                            style={{ backgroundColor: cardBg, borderColor: cardBorder }}
                          >
                            <div
                              className="col-span-2 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider border-b flex items-center justify-between text-slate-400"
                              style={{ borderColor: isDark ? "#334155" : "#f1f5f9" }}
                            >
                              <span>Select Question Type</span>
                              <span className="text-primary-500 font-mono">{BLOCK_TYPES.length} types</span>
                            </div>

                            {BLOCK_TYPES.map((item) => {
                              const ItemIcon = item.icon;
                              return (
                                <button
                                  key={item.type}
                                  type="button"
                                  onClick={() => addBlock(item.type)}
                                  className={`flex items-center gap-2 p-2 rounded-xl text-left transition font-semibold cursor-pointer text-xs ${
                                    isDark ? "hover:bg-slate-700/60 text-slate-200" : "hover:bg-primary-50 hover:text-primary-600 text-slate-800"
                                  }`}
                                >
                                  <div className="w-6 h-6 rounded-lg bg-primary-500/10 text-primary-600 flex items-center justify-center shrink-0 border border-primary-500/20">
                                    <ItemIcon className="w-3.5 h-3.5" />
                                  </div>
                                  <div>
                                    <span className="block text-[11px] font-bold">{item.label}</span>
                                    <span className="block text-[9px] text-slate-400 truncate max-w-[90px]">{item.desc}</span>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      <div className="text-xs font-semibold" style={{ color: isDark ? "#64748b" : "#94a3b8" }}>
                        {blocks.length} {blocks.length === 1 ? "question" : "questions"} in form
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>

      {/* CUSTOMIZE DRAWER */}
      {showCustomize && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/70 flex justify-end"
          onClick={() => setShowCustomize(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full shadow-2xl flex flex-col overflow-hidden text-xs transition-colors duration-200"
            style={{
              backgroundColor: isDark ? "#0f172a" : "#ffffff",
              color: isDark ? "#f8fafc" : "#0f172a",
              borderLeft: `1px solid ${isDark ? "#1e293b" : "#e2e8f0"}`
            }}
          >
            <div
              className="px-6 py-4 border-b flex items-center justify-between shrink-0"
              style={{ borderColor: isDark ? "#1e293b" : "#f1f5f9" }}
            >
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4 text-primary-500" />
                <h3 className="font-bold text-sm" style={{ color: isDark ? "#f8fafc" : "#0f172a" }}>Customize Theme</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowCustomize(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="space-y-2">
                <FieldLabel isDark={isDark}>Theme Mode</FieldLabel>
                <div className="grid grid-cols-2 gap-2">
                  {["Light", "Dark"].map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => updateTheme({ themeMode: mode })}
                      className={`py-2 rounded-xl border font-bold transition cursor-pointer text-xs ${
                        theme.themeMode === mode
                          ? "border-primary-500 bg-primary-500/10 text-primary-400"
                          : isDark
                          ? "border-slate-700 text-slate-300 hover:bg-slate-800"
                          : "border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <FieldLabel isDark={isDark}>Font Family</FieldLabel>
                <div className="relative">
                  <select
                    value={theme.font}
                    onChange={(e) => updateTheme({ font: e.target.value })}
                    className="w-full px-3 py-2 border rounded-xl outline-none focus:border-primary-400 transition appearance-none pr-8"
                    style={{
                      backgroundColor: isDark ? "#1e293b" : "#ffffff",
                      borderColor: isDark ? "#334155" : "#e2e8f0",
                      color: isDark ? "#f8fafc" : "#0f172a"
                    }}
                  >
                    {FONT_OPTIONS.map((font) => (
                      <option key={font} value={font} style={{ backgroundColor: isDark ? "#1e293b" : "#ffffff" }}>
                        {font}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <ColorField label="Background" value={effectiveBg} onChange={(v) => updateTheme({ background: v })} isDark={isDark} />
                <ColorField label="Text Color" value={effectiveText} onChange={(v) => updateTheme({ textColor: v })} isDark={isDark} />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <ColorField label="Button background" value={theme.buttonBg} onChange={(v) => updateTheme({ buttonBg: v })} isDark={isDark} />
                <ColorField label="Button text" value={theme.buttonTextColor} onChange={(v) => updateTheme({ buttonTextColor: v })} isDark={isDark} />
              </div>

              <ColorField label="Accent" value={theme.accent} onChange={(v) => updateTheme({ accent: v })} isDark={isDark} />

              <div className="border-t pt-4" style={{ borderColor: isDark ? "#1e293b" : "#f1f5f9" }}>
                <SectionHeading pro isDark={isDark}>Advanced</SectionHeading>
              </div>

              <div className="space-y-2">
                <SectionHeading isDark={isDark}>Layout</SectionHeading>
                <div className="grid grid-cols-2 gap-3">
                  <NumberField label="Page width" value={theme.pageWidth} onChange={(v) => updateTheme({ pageWidth: v })} isDark={isDark} />
                  <NumberField label="Base font size" value={theme.baseFontSize} onChange={(v) => updateTheme({ baseFontSize: v })} isDark={isDark} />
                </div>
              </div>

              {/* Logo Settings */}
              <div className="space-y-3">
                <FieldLabel isDark={isDark}>Logo</FieldLabel>
                <div className="grid grid-cols-[56px_1fr] gap-3 items-start">
                  <button
                    type="button"
                    onClick={() => logoInputRef.current?.click()}
                    className="w-14 h-14 rounded-xl border border-dashed flex items-center justify-center overflow-hidden transition cursor-pointer"
                    style={{
                      backgroundColor: isDark ? "#1e293b" : "#f8fafc",
                      borderColor: isDark ? "#334155" : "#cbd5e1"
                    }}
                  >
                    {logoUrl ? (
                      <img src={logoUrl} alt="Logo" className="w-full h-full object-cover" />
                    ) : (
                      <ImageIcon className="w-5 h-5 text-slate-400" />
                    )}
                  </button>
                  <div className="grid grid-cols-3 gap-2">
                    <NumberField label="Width" value={theme.logoWidth} onChange={(v) => updateTheme({ logoWidth: v })} isDark={isDark} />
                    <NumberField label="Height" value={theme.logoHeight} onChange={(v) => updateTheme({ logoHeight: v })} isDark={isDark} />
                    <NumberField label="Radius" value={theme.logoRadius} onChange={(v) => updateTheme({ logoRadius: v })} isDark={isDark} />
                  </div>
                </div>

                <div>
                  <FieldLabel isDark={isDark}>Logo Position</FieldLabel>
                  <ToggleIconGroup
                    value={pos}
                    onChange={(v) => updateTheme({ logoPosition: v })}
                    isDark={isDark}
                    options={[
                      { key: "bottom-left", label: "Left", icon: AlignLeft },
                      { key: "center", label: "Center", icon: AlignCenter },
                      { key: "bottom-right", label: "Right", icon: AlignRight }
                    ]}
                  />
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex-1">
                    <TextField
                      value={logoUrl.startsWith("data:") ? "" : logoUrl}
                      onChange={setLogoUrl}
                      placeholder={logoUrl.startsWith("data:") ? "Uploaded image (saved)" : "Or paste Logo Image URL..."}
                      isDark={isDark}
                    />
                  </div>
                  {logoUrl && (
                    <button
                      type="button"
                      onClick={() => setLogoUrl("")}
                      className="px-3 py-2 rounded-xl border text-rose-500 font-semibold hover:bg-rose-500/10 cursor-pointer"
                      style={{ borderColor: isDark ? "#334155" : "#e2e8f0" }}
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>

              {/* Inputs & Buttons Customization Sections */}
              <div className="space-y-2">
                <SectionHeading isDark={isDark}>Inputs</SectionHeading>
                <div className="grid grid-cols-2 gap-3">
                  <TextField label="Width" value={theme.inputWidth} onChange={(v) => updateTheme({ inputWidth: v })} isDark={isDark} />
                  <NumberField label="Height" value={theme.inputHeight} onChange={(v) => updateTheme({ inputHeight: v })} isDark={isDark} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <ColorField label="Background" value={inputBg} onChange={(v) => updateTheme({ inputBg: v })} isDark={isDark} />
                  <ColorField label="Placeholder" value={theme.inputPlaceholder} onChange={(v) => updateTheme({ inputPlaceholder: v })} isDark={isDark} />
                </div>
              </div>
            </div>

            <div
              className="px-6 py-3 border-t flex items-center justify-end shrink-0"
              style={{
                backgroundColor: isDark ? "#0f172a" : "#f8fafc",
                borderColor: isDark ? "#1e293b" : "#e2e8f0"
              }}
            >
              <button
                type="button"
                onClick={() => setShowCustomize(false)}
                className="px-4 py-2 rounded-xl bg-primary-600 text-white font-bold text-xs hover:bg-primary-500 cursor-pointer shadow-sm"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SETTINGS MODAL */}
      {showSettings && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4"
          onClick={() => setShowSettings(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl shadow-2xl border border-slate-200 max-w-md w-full overflow-hidden text-slate-900"
          >
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-900">Form Settings</h3>
              <button onClick={() => setShowSettings(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-700 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Catalog Category</label>
                <div className="relative">
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl outline-none focus:border-primary-400 transition bg-white appearance-none pr-8"
                  >
                    {CATEGORY_OPTIONS.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Respondent Description</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl outline-none focus:border-primary-400 transition"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Submit Button Text</label>
                <input
                  type="text"
                  value={buttonText}
                  onChange={(e) => setButtonText(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl outline-none focus:border-primary-400 transition"
                />
              </div>
            </div>
            <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-end">
              <button
                type="button"
                onClick={() => setShowSettings(false)}
                className="px-4 py-2 rounded-xl bg-primary-600 text-white font-bold text-xs hover:bg-primary-500 cursor-pointer"
              >
                Save Settings
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LIVE RESPONDENT PREVIEW MODAL */}
      {showPreview && (
        <div className="fixed inset-0 z-50 flex flex-col bg-white">
          <style>{`.tc-preview-input::placeholder{color:${theme.inputPlaceholder || "#94a3b8"};}`}</style>

          {/* PREVIEW NAVBAR */}
          <div
            className="px-4 sm:px-6 py-3.5 flex items-center justify-between shrink-0 gap-3 border-b transition-colors duration-200 shadow-xs"
            style={{
              backgroundColor: isDark ? "#0f172a" : "#ffffff",
              borderColor: isDark ? "#1e293b" : "#e2e8f0",
              color: effectiveText
            }}
          >
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={() => setShowPreview(false)}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer shrink-0 border ${
                  isDark
                    ? "bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700"
                    : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Back to Editor</span>
              </button>

              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-full bg-primary-500/10 text-primary-600 flex items-center justify-center shrink-0 border border-primary-500/20">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-xs leading-tight truncate">Live Respondent View</div>
                  <div className="text-[10px] text-slate-400 truncate">Test interactivity before publishing</div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {[
                ["desktop", Monitor, "Desktop"],
                ["mobile", Smartphone, "Mobile"]
              ].map(([key, DevIcon, label]) => (
                <button
                  key={key}
                  onClick={() => setPreviewDevice(key)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer border ${
                    previewDevice === key
                      ? "bg-primary-600 border-primary-600 text-white shadow-sm"
                      : isDark
                      ? "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700"
                      : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <DevIcon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* PREVIEW CANVAS */}
          {(() => {
            const isMobile = previewDevice === "mobile";
            const pc = container(isMobile, false);

            return (
              <div
                className="flex-1 overflow-y-auto p-0"
                style={{ backgroundColor: effectiveBg }}
              >
                <div
                  className="w-full min-h-full overflow-hidden transition-all duration-300"
                  style={{
                    backgroundColor: effectiveBg,
                    color: effectiveText,
                    fontFamily: fontFamilyFor(theme.font),
                    fontSize: `${t.baseFontSize}px`,
                    maxWidth: isMobile ? 390 : undefined,
                    margin: isMobile ? "16px auto" : undefined,
                    minHeight: isMobile ? "calc(100% - 32px)" : undefined,
                    borderRadius: isMobile ? 24 : undefined,
                    boxShadow: isMobile ? "0 18px 50px rgba(15, 23, 42, 0.18)" : undefined
                  }}
                >
                  {sectionOrder.map((sectionId) => {
                    if (sectionId === "cover" && coverUrl) {
                      return <div key="pv-cover">{renderCover(isMobile, false)}</div>;
                    }
                    if (sectionId === "logo" && logoUrl && !coverUrl) {
                      return <div key="pv-logo">{renderStandaloneLogo(isMobile, false)}</div>;
                    }
                    if (sectionId === "header" && !isHeaderInsideCover) {
                      return <div key="pv-header">{renderHeader(isMobile, false)}</div>;
                    }

                    if (sectionId === "blocks") {
                      return (
                        <div key="pv-blocks" className={pc.className} style={{ ...pc.style, paddingTop: 32 }}>
                          <div className="space-y-4">
                            {blocks.length > 0 ? (
                              blocks.map((block) => (
                                <div
                                  key={block.id}
                                  className="space-y-1.5 text-left"
                                >
                                  {block.type !== "heading" && (
                                    <label className="font-bold block" style={{ fontSize: 14 }}>
                                      {block.label} {block.required && <span style={{ color: theme.accent }}>*</span>}
                                    </label>
                                  )}

                                  <div>
                                    {block.type === "heading" ? (
                                      <div
                                        className="font-bold border-b pb-1"
                                        style={{ fontSize: 16, borderColor: isDark ? "#334155" : "#e2e8f0" }}
                                      >
                                        {block.label}
                                      </div>
                                    ) : block.type === "social" ? (
                                      <div className="space-y-2">
                                        {block.options?.map((option, index) => {
                                          const net = SOCIAL_NETWORKS.find((item) => item.key === option.network) || SOCIAL_NETWORKS[0];
                                          const logoKey = SOCIAL_NETWORK_LOGO_KEY[net.key];
                                          return (
                                          <div key={index} className="flex items-center gap-2">
                                            <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border border-slate-200 bg-white">
                                              {logoKey ? (
                                                <ColoredBrandLogo logo={OPTION_BRAND_LOGOS[logoKey]} color={net.color} className="w-4.5 h-4.5" />
                                              ) : (
                                                <Globe2 className="w-4.5 h-4.5" style={{ color: net.color }} />
                                              )}
                                            </div>
                                            <input
                                              type="url"
                                              defaultValue={option.value || ""}
                                              placeholder={net.placeholder}
                                              className="tc-preview-input flex-1 outline-none"
                                              style={{
                                                background: inputBg,
                                                height: `${t.inputHeight}px`,
                                                borderWidth: `${t.inputBorderWidth}px`,
                                                borderStyle: "solid",
                                                borderColor: inputBorder,
                                                borderRadius: `${t.inputBorderRadius}px`,
                                                padding: "0 12px",
                                                fontSize: 14,
                                                color: "inherit"
                                              }}
                                            />
                                          </div>
                                          );
                                        })}
                                      </div>
                                    ) : block.type === "file" || block.type === "image" ? (
                                      <label
                                        className="tc-preview-input w-full outline-none flex items-center gap-2 cursor-pointer transition hover:opacity-90"
                                        style={{
                                          background: inputBg,
                                          height: `${t.inputHeight}px`,
                                          borderWidth: `${t.inputBorderWidth}px`,
                                          borderStyle: "solid",
                                          borderColor: inputBorder,
                                          borderRadius: `${t.inputBorderRadius}px`,
                                          padding: "0 12px",
                                          fontSize: 14,
                                          color: theme.inputPlaceholder || (isDark ? "#64748b" : "#94a3b8"),
                                          boxSizing: "border-box"
                                        }}
                                      >
                                        {block.type === "image" ? <ImageIcon className="w-4 h-4 text-primary-500 shrink-0" /> : <FileUp className="w-4 h-4 text-primary-500 shrink-0" />}
                                        <span className="truncate">{block.type === "image" ? "Click to upload an image..." : "Click to upload a file..."}</span>
                                        <input
                                          type="file"
                                          accept={block.type === "image" ? "image/*" : undefined}
                                          className="hidden"
                                          onChange={(e) => {
                                            if (e.target.files?.[0]) alert(`Selected: ${e.target.files[0].name}`);
                                          }}
                                        />
                                      </label>
                                    ) : block.type === "textarea" ? (
                                      <textarea
                                        rows={3}
                                        placeholder="Type your detailed answer here..."
                                        className="tc-preview-input w-full outline-none"
                                        style={{
                                          background: inputBg,
                                          borderWidth: `${t.inputBorderWidth}px`,
                                          borderStyle: "solid",
                                          borderColor: inputBorder,
                                          borderRadius: `${t.inputBorderRadius}px`,
                                          padding: "10px 12px",
                                          fontSize: 14,
                                          color: "inherit"
                                        }}
                                      />
                                    ) : block.type === "select" ? (
                                      <PreviewDropdown
                                        options={block.options || []}
                                        theme={theme}
                                        inputBg={inputBg}
                                        inputBorder={inputBorder}
                                        t={t}
                                        effectiveText={effectiveText}
                                      />
                                    ) : block.type === "multiple_choice" ? (
                                      <div className="space-y-1.5">
                                        {block.options?.map((opt, i) => (
                                          <label key={i} className="flex items-center gap-2 cursor-pointer" style={{ fontSize: 14 }}>
                                            <input type="radio" name={`choice-${block.id}`} style={{ accentColor: theme.accent }} />
                                            <OptionBrandIcon option={opt} />
                                            <span>{opt?.value}</span>
                                          </label>
                                        ))}
                                      </div>
                                    ) : block.type === "checkbox" ? (
                                      <div className="space-y-1.5">
                                        {block.options?.map((opt, i) => (
                                          <label key={i} className="flex items-center gap-2 cursor-pointer" style={{ fontSize: 14 }}>
                                            <input type="checkbox" style={{ accentColor: theme.accent }} />
                                            <OptionBrandIcon option={opt} />
                                            <span>{opt?.value}</span>
                                          </label>
                                        ))}
                                      </div>
                                    ) : block.type === "legal" ? (
                                      <label className="flex items-center gap-2 cursor-pointer" style={{ fontSize: 14 }}>
                                        <input type="checkbox" style={{ accentColor: theme.accent }} />
                                        <span>I agree to the terms and conditions</span>
                                      </label>
                                    ) : block.type === "rating" ? (
                                      <div className="flex gap-1.5">
                                        {[1, 2, 3, 4, 5].map((s) => (
                                          <Star key={s} className="w-5 h-5" style={{ fill: theme.accent, color: theme.accent }} />
                                        ))}
                                      </div>
                                    ) : (
                                      <input
                                        type={
                                          block.type === "email"
                                            ? "email"
                                            : block.type === "date"
                                            ? "date"
                                            : block.type === "number"
                                            ? "number"
                                            : block.type === "phone"
                                            ? "tel"
                                            : block.type === "url"
                                            ? "url"
                                            : block.type === "time"
                                            ? "time"
                                            : "text"
                                        }
                                        placeholder={
                                          block.type === "email"
                                            ? "name@example.com"
                                            : block.type === "phone"
                                            ? "+1 (555) 000-0000"
                                            : block.type === "number"
                                            ? "12345"
                                            : block.type === "url"
                                            ? "https://example.com"
                                            : block.type === "date"
                                            ? "YYYY-MM-DD"
                                            : block.type === "time"
                                            ? "12:00 PM"
                                            : "Your answer..."
                                        }
                                        className="tc-preview-input outline-none"
                                        style={{
                                          background: inputBg,
                                          height: `${t.inputHeight}px`,
                                          borderWidth: `${t.inputBorderWidth}px`,
                                          borderStyle: "solid",
                                          borderColor: inputBorder,
                                          borderRadius: `${t.inputBorderRadius}px`,
                                          padding: "0 12px",
                                          fontSize: 14,
                                          width: theme.inputWidth || "100%",
                                          maxWidth: "100%",
                                          color: "inherit"
                                        }}
                                      />
                                    )}
                                  </div>
                                </div>
                              ))
                            ) : (
                              <div
                                className="text-center py-10 border-2 border-dashed rounded-2xl"
                                style={{ borderColor: isDark ? "#334155" : "#e2e8f0" }}
                              >
                                <p className="font-semibold opacity-70">No questions added yet.</p>
                                <p className="text-[11px] opacity-50 mt-1">
                                  Add blocks in the editor canvas to see them in action here.
                                </p>
                              </div>
                            )}
                          </div>

                          <div
                            style={{
                              display: "flex",
                              justifyContent:
                                theme.buttonAlign === "left"
                                  ? "flex-start"
                                  : theme.buttonAlign === "right"
                                  ? "flex-end"
                                  : "center",
                              marginTop: `${t.buttonVMargin}px`,
                              paddingBottom: 32
                            }}
                          >
                            <button
                              type="button"
                              onClick={() => alert("Submitted successfully in preview!")}
                              className="font-bold shadow-md cursor-pointer transition active:scale-95"
                              style={{
                                backgroundColor: (!theme.buttonBg || theme.buttonBg === "#ea580c" || theme.buttonBg === "#f97316" || theme.buttonBg === "#f59e0b" || theme.buttonBg === "#d97706" || theme.buttonBg === "orange" || theme.buttonBg === "amber")
                                  ? "#2d5bff"
                                  : theme.buttonBg,
                                color: theme.buttonTextColor,
                                fontSize: `${t.buttonFontSize}px`,
                                borderRadius: `${t.buttonCornerRadius}px`,
                                height: `${t.buttonHeight}px`,
                                padding: `0 ${t.buttonHPadding}px`,
                                width: theme.buttonWidthMode === "fill" || isMobile ? "100%" : "auto"
                              }}
                            >
                              {buttonText}
                            </button>
                          </div>
                        </div>
                      );
                    }

                    return null;
                  })}
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}