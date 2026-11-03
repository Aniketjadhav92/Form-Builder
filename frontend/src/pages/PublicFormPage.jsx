import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";
import { api } from "@/lib/api";
import TurnstileWidget from "@/components/common/TurnstileWidget";

export default function PublicFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [responses, setResponses] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");

  useEffect(() => {
    api.getForm(id)
      .then((data) => setForm(data.form))
      .catch((requestError) => setError(requestError.message || "Failed to load form."))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload = {
      formId: id,
      formTitle: form?.title || "Untitled Form",
      turnstileToken,
      responses: Object.entries(responses).map(([blockId, val]) => {
        const block = form.blocks.find(b => String(b.id) === String(blockId));
        return { label: block?.label || "Question", value: val };
      })
    };

    try {
      await api.submitForm(payload);
      setIsSubmitted(true);
      navigate("/thank-you", {
        state: {
          formTitle: form?.title || "Thank you!",
          successMessage: form?.settings?.successMessage || "Your response has been successfully submitted.",
        },
      });
    } catch (err) {
      alert(err.message || "Failed to submit response.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center text-sm font-medium text-slate-500">Loading form...</div>;
  if (error) return <div className="min-h-screen flex items-center justify-center text-sm font-semibold text-red-600">{error}</div>;

  const styles = form?.styles || {
    background: "#ffffff",
    text: "#0f172a",
    accent: "#2d5bff",
    buttonBgColor: "#2d5bff",
    buttonTextColor: "#ffffff",
    pageWidth: "700px",
    baseFontSize: "16px",
    inputBgColor: "#ffffff",
    inputBorderColor: "#e2e8f0",
    inputRadius: "12px",
    buttonRadius: "12px",
    buttonHeight: "42px"
  };

  return (
    <div className="min-h-screen py-12 px-4 flex justify-center" style={{ backgroundColor: styles.background, color: styles.text, fontSize: styles.baseFontSize }}>
      <main className="w-full" style={{ maxWidth: styles.pageWidth }}>
        {isSubmitted ? (
          <div className="text-center py-16 space-y-4 border rounded-3xl p-8 shadow-sm" style={{ borderColor: styles.inputBorderColor, backgroundColor: styles.inputBgColor }}>
            <div className="w-14 h-14 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center mx-auto">
              <Check className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold">Thank you!</h3>
            <p className="text-xs opacity-70">{form?.settings?.successMessage || "Your response has been successfully submitted."}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            {form?.styles?.coverUrl && (
              <div className="w-full overflow-hidden rounded-2xl shadow-md border mb-6" style={{ height: form.styles.coverHeight || "180px", borderColor: styles.inputBorderColor }}>
                <img src={form.styles.coverUrl} alt="Cover" className="w-full h-full object-cover" />
              </div>
            )}
            <div className="border-b pb-6" style={{ borderColor: styles.inputBorderColor }}>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{form?.title || "Untitled Form"}</h1>
              <p className="text-xs opacity-60 mt-1">Please fill out the fields below.</p>
            </div>

            <div className="space-y-6">
              {form?.blocks?.map((block, idx) => (
                <div key={block.id || idx} className="p-6 border rounded-2xl shadow-xs space-y-3" style={{ backgroundColor: styles.inputBgColor, borderColor: styles.inputBorderColor, borderRadius: styles.inputRadius }}>
                  <label className="text-xs font-bold block">{block.label || `Question ${idx + 1}`}</label>
                  {block.type === 'text' || block.type === 'email' || block.type === 'link' || block.type === 'number' ? (
                    <input 
                      type="text" 
                      required
                      value={responses[block.id] || ""}
                      onChange={(e) => setResponses({...responses, [block.id]: e.target.value})}
                      placeholder="Type your answer..."
                      className="w-full text-xs p-3.5 border outline-none transition focus:ring-2 focus:ring-primary-500/20"
                      style={{ backgroundColor: styles.background, color: styles.text, borderColor: styles.inputBorderColor, borderRadius: styles.inputRadius }}
                    />
                  ) : block.type === 'textarea' ? (
                    <textarea 
                      rows={3} 
                      required
                      value={responses[block.id] || ""}
                      onChange={(e) => setResponses({...responses, [block.id]: e.target.value})}
                      placeholder="Type your detailed response..."
                      className="w-full text-xs p-3.5 border outline-none resize-none transition focus:ring-2 focus:ring-primary-500/20"
                      style={{ backgroundColor: styles.background, color: styles.text, borderColor: styles.inputBorderColor, borderRadius: styles.inputRadius }}
                    />
                  ) : ['radio', 'checkbox', 'dropdown', 'multi-select', 'ranking'].includes(block.type) ? (
                    <div className="space-y-2 pt-1">
                      {(block.options || ["Option 1", "Option 2"]).map((opt, optIdx) => (
                        <label key={optIdx} className="flex items-center gap-3 text-xs cursor-pointer p-2 rounded-xl hover:bg-primary-50/45 transition">
                          <input 
                            type={block.type === 'radio' ? 'radio' : 'checkbox'} 
                            name={`pub-${block.id}`} 
                            onChange={() => setResponses({...responses, [block.id]: opt})}
                            className="accent-primary-600 cursor-pointer w-4 h-4" 
                          />
                          <span className="font-medium">{opt}</span>
                        </label>
                      ))}
                    </div>
                  ) : (
                    <input 
                      type="text" 
                      value={responses[block.id] || ""}
                      onChange={(e) => setResponses({...responses, [block.id]: e.target.value})}
                      placeholder="Your answer..."
                      className="w-full text-xs p-3.5 border outline-none"
                      style={{ backgroundColor: styles.background, color: styles.text, borderColor: styles.inputBorderColor, borderRadius: styles.inputRadius }}
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="pt-6">
              <TurnstileWidget onToken={setTurnstileToken} />
              <button 
                type="submit"
                disabled={isSubmitting}
                style={{ backgroundColor: styles.buttonBgColor, color: styles.buttonTextColor, borderRadius: styles.buttonRadius, height: styles.buttonHeight }}
                className="w-full font-bold shadow-lg cursor-pointer hover:opacity-95 transition flex items-center justify-center gap-2 text-xs"
              >
                <span>{isSubmitting ? "Submitting..." : "Submit Response"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
