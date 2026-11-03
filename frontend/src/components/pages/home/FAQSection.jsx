import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    q: "Is LoyaNox really free?",
    a: "Yes! 99% of LoyaNox features are available for free to everyone. We don't charge per response or per form. We have a \"Pro\" plan for advanced features like custom domains, partial submissions, and removing branding.",
  },
  {
    q: "How secure is my data?",
    a: "Data security is our top priority. We use industry-standard encryption, are GDPR compliant, and our servers are located in the EU. We do not sell your data or your respondents' data to third parties.",
  },
  {
    q: "How does LoyaNox compare to Typeform?",
    a: "LoyaNox offers a much more generous free tier with unlimited forms and responses. While Typeform focuses on \"one question at a time,\" LoyaNox works like a document, allowing for more flexible and faster form building.",
  },
];

export default function FAQSection() {
  // Changed 0 to null so no accordion item is expanded initially
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="relative overflow-hidden bg-white py-0 sm:py-0">
      {/* Enhanced Background Glow */}

      <div className="mx-auto max-w-3xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center"
        >
          {/* Badge Container */}
          <div className="inline-block">
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 rounded-full bg-primary-500 px-3.5 py-1.5 !text-[10px] font-bold uppercase tracking-[0.16em] text-white border border-primary-400/30 shadow-[0_6px_14px_-3px_rgba(45,91,255,0.35)] transition-all duration-200 cursor-pointer select-none"
            >
              <HelpCircle className="h-3.5 w-3.5 text-primary-100" />
              <span>Support & FAQ</span>
            </motion.span>
          </div>

          <h2 className="mt-4 !text-xl font-extrabold tracking-tight text-slate-950 sm:!text-2xl">
            Frequently Asked{" "}
            <span className="text-primary-600">
              Questions
            </span>
          </h2>
          <p className="mx-auto mt-2 max-w-md !text-xs leading-relaxed text-slate-500 sm:!text-sm">
            Everything you need to know about the product and billing.
          </p>
        </motion.div>

        {/* Accordion List */}
        <div className="mt-8 space-y-2.5 sm:mt-9 sm:space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 cursor-pointer ${
                  isOpen
                    ? "border-primary-300/80 bg-white shadow-xl shadow-primary-500/5 border-l-4 border-l-primary-500"
                    : "border-slate-200/80 bg-slate-50/50 hover:border-primary-300/60 hover:bg-white hover:shadow-md"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between p-3.5 text-left transition-colors sm:p-4 cursor-pointer"
                >
                  <h3
                    className={`pr-3 !text-[12px] font-bold leading-snug transition-colors sm:!text-[13px] ${
                      isOpen ? "text-primary-600" : "text-slate-900"
                    }`}
                  >
                    {faq.q}
                  </h3>
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen
                        ? "bg-primary-500 text-white shadow-md shadow-primary-500/20 rotate-180"
                        : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-3.5 pb-3.5 pt-0 sm:px-4 sm:pb-4">
                        <div className="border-t border-slate-100 pt-3">
                          <p className="!text-[12px] leading-relaxed text-slate-600 sm:!text-[13px]">
                            {faq.a}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
