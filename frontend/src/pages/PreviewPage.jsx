import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Smartphone, Monitor, CheckCircle2, ShieldCheck, Sparkle } from "lucide-react";
import { motion } from "framer-motion";

export default function PreviewPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(null);
  const [previewDevice, setPreviewDevice] = useState("desktop");
  const [previewFormValues, setPreviewFormValues] = useState({});
  const [isPreviewSubmitted, setIsPreviewSubmitted] = useState(false);

  useEffect(() => {
    const savedData = localStorage.getItem("previewFormData");
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  if (!formData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-slate-600 text-xs font-sans">
        No preview data found. Please return to the builder and click preview.
      </div>
    );
  }

  const { title, blocks, styles, formSettings } = formData;

  return (
    <div 
      className="min-h-screen relative overflow-x-hidden antialiased font-sans flex flex-col"
      style={{ backgroundColor: styles.background, color: styles.text }}
    >
      {/* Top Header Bar */}
      <div className="px-6 py-3.5 flex items-center justify-between border-b shrink-0 bg-slate-900 text-white shadow-md z-20" style={{ borderColor: styles.inputBorderColor }}>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-800 hover:bg-slate-700 transition cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Editor</span>
          </button>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-xl bg-primary-600 text-white flex items-center justify-center shadow-sm">
              <Sparkle className="w-3.5 h-3.5" />
            </div>
            <div>
              <h4 className="font-bold text-xs tracking-wide">Live Respondent View</h4>
              <p className="text-[10px] text-slate-400">Test interactivity before publishing</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-slate-800 rounded-xl p-1 border border-slate-700 text-xs shadow-inner">
            <button 
              onClick={() => setPreviewDevice("desktop")}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-medium transition cursor-pointer ${previewDevice === "desktop" ? "bg-primary-600 text-white shadow-sm" : "text-slate-400 hover:text-white"}`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Desktop</span>
            </button>
            <button 
              onClick={() => setPreviewDevice("mobile")}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-medium transition cursor-pointer ${previewDevice === "mobile" ? "bg-primary-600 text-white shadow-sm" : "text-slate-400 hover:text-white"}`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Mobile</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Preview Container */}
      <div className="flex-1 overflow-y-auto p-6 sm:p-12 flex justify-center">
        <div className={`w-full transition-all duration-300 ${previewDevice === "mobile" ? "max-w-xs" : "max-w-xl"}`}>
          {previewDevice === "mobile" && (
            <div className="w-28 h-3.5 bg-slate-900 rounded-full mx-auto mb-6 shrink-0" />
          )}

          {/* Interactive Submission Success State */}
          {isPreviewSubmitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 space-y-5 border rounded-3xl p-8 shadow-xl bg-primary-50/50"
              style={{ borderColor: styles.inputBorderColor }}
            >
              <div className="w-16 h-16 rounded-full bg-primary-600 text-white flex items-center justify-center mx-auto shadow-lg animate-bounce">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-extrabold tracking-tight" style={{ color: styles.text }}>Success! Response Recorded</h3>
                <p className="text-xs opacity-70 leading-relaxed max-w-sm mx-auto">{formSettings?.successMessage || "Your response has been successfully submitted."}</p>
              </div>
              <button 
                onClick={() => { setIsPreviewSubmitted(false); setPreviewFormValues({}); }} 
                className="px-5 py-2.5 text-xs font-bold rounded-xl border cursor-pointer transition shadow-sm hover:bg-primary-50"
                style={{ borderColor: styles.inputBorderColor, color: styles.text }}
              >
                Test response again
              </button>
            </motion.div>
          ) : (
            <div className="space-y-8 pb-10">
              {/* Cover Image & Logo */}
              {(styles.coverUrl || styles.logoUrl) && (
                <div className="relative mb-14">
                  {styles.coverUrl ? (
                    <div className="w-full overflow-hidden rounded-2xl shadow-md border relative" style={{ height: styles.coverHeight, borderColor: styles.inputBorderColor }}>
                      <img src={styles.coverUrl} alt="Cover Banner" className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div className="w-full rounded-2xl bg-slate-100 border border-dashed" style={{ height: styles.coverHeight, borderColor: styles.inputBorderColor }} />
                  )}
                  {styles.logoUrl && (
                    <div className="absolute -bottom-6 left-6 z-20">
                      <div className="shadow-lg border-4 rounded-full overflow-hidden bg-white" style={{ borderColor: styles.background, width: styles.logoWidth, height: styles.logoHeight }}>
                        <img src={styles.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Title & Description Header */}
              <div className="space-y-2 border-b pb-6" style={{ borderColor: styles.inputBorderColor }}>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight" style={{ color: styles.text }}>{title || "Untitled Form"}</h1>
                <p className="text-xs opacity-60 leading-relaxed">Please complete all required fields below. Your responses are encrypted and secure.</p>
              </div>

              {/* Form Blocks */}
              {blocks.length === 0 ? (
                <div className="text-center py-16 text-xs opacity-50 border-2 border-dashed rounded-3xl p-8" style={{ borderColor: styles.inputBorderColor }}>
                  <p className="font-semibold">No questions added yet.</p>
                  <p className="text-[11px] opacity-70 mt-1">Add blocks in the editor canvas to see them in action here.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {blocks.map((block, i) => (
                    <div 
                      key={block.id} 
                      className="p-6 border rounded-2xl shadow-sm space-y-3 transition-all hover:shadow-md" 
                      style={{ backgroundColor: styles.inputBgColor, borderColor: styles.inputBorderColor, borderRadius: styles.inputRadius }}
                    >
                      <label className="text-xs font-bold block tracking-wide" style={{ color: styles.text }}>
                        {block.label || `Question ${i + 1}`}
                      </label>

                      {block.type === 'text' || block.type === 'email' || block.type === 'link' || block.type === 'number' ? (
                        <input 
                          type="text" 
                          value={previewFormValues[block.id] || ""}
                          onChange={(e) => setPreviewFormValues({...previewFormValues, [block.id]: e.target.value})}
                          placeholder="Type your answer here..." 
                          className="w-full text-xs p-3.5 border outline-none transition" 
                          style={{ backgroundColor: styles.background, color: styles.text, borderColor: styles.inputBorderColor, borderRadius: styles.inputRadius }} 
                        />
                      ) : block.type === 'textarea' ? (
                        <textarea 
                          rows={3} 
                          value={previewFormValues[block.id] || ""}
                          onChange={(e) => setPreviewFormValues({...previewFormValues, [block.id]: e.target.value})}
                          placeholder="Type your detailed response here..." 
                          className="w-full text-xs p-3.5 border outline-none resize-none transition" 
                          style={{ backgroundColor: styles.background, color: styles.text, borderColor: styles.inputBorderColor, borderRadius: styles.inputRadius }} 
                        />
                      ) : ['radio', 'checkbox', 'dropdown', 'multi-select', 'ranking'].includes(block.type) ? (
                        <div className="space-y-2.5 pt-1" style={{ color: styles.text }}>
                          {(block.options || ["Option 1", "Option 2"]).map((opt, idx) => (
                            <label key={idx} className="flex items-center gap-3 text-xs cursor-pointer p-2 rounded-xl hover:bg-primary-50/40 transition border border-transparent hover:border-primary-200">
                              <input type={block.type === 'radio' ? 'radio' : 'checkbox'} name={`preview-${block.id}-${idx}`} className="accent-primary-600 cursor-pointer w-4 h-4" />
                              <span className="font-medium">{opt}</span>
                            </label>
                          ))}
                        </div>
                      ) : (
                        <input 
                          type="text" 
                          value={previewFormValues[block.id] || ""}
                          onChange={(e) => setPreviewFormValues({...previewFormValues, [block.id]: e.target.value})}
                          placeholder="Your answer..." 
                          className="w-full text-xs p-3.5 border outline-none transition" 
                          style={{ backgroundColor: styles.background, color: styles.text, borderColor: styles.inputBorderColor, borderRadius: styles.inputRadius }} 
                        />
                      )}
                    </div>
                  ))}

                  {/* Submit Button & Badge */}
                  <div className="pt-6 space-y-4">
                    <button 
                      onClick={() => setIsPreviewSubmitted(true)}
                      style={{ backgroundColor: styles.buttonBgColor, color: styles.buttonTextColor, borderRadius: styles.buttonRadius, height: styles.buttonHeight, padding: `0 ${styles.buttonHorizontalPadding}`, fontSize: styles.buttonFontSize }}
                      className="font-bold shadow-lg cursor-pointer hover:opacity-95 transition w-full flex items-center justify-center gap-2 active:scale-98"
                    >
                      <span>Submit Response</span>
                    </button>

                    <div className="flex items-center justify-center gap-1.5 text-[10px] opacity-50 pt-2 font-medium">
                      <ShieldCheck className="w-3.5 h-3.5 text-primary-600" />
                      <span>Powered by secure professional forms builder</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}