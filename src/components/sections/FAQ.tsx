import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import React from "react";
import { FAQS } from "@/data/faq";

export const FAQ = () => {
  const [open, setOpen] = React.useState<number | null>(0);

  const toggle = (index: number) => {
    setOpen(open === index ? null : index);
  };

  return (
    <section className="bg-ivory text-midnight">
      <div className="container-section">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="eyebrow text-midnight">Questions</span>
          <h2 className="text-h2 font-heading font-bold mb-4 text-balance">
            Frequently asked questions
          </h2>
          <p className="text-slate-700 text-small">
            Straight answers for decision-makers considering a project with
            VAYRON.
          </p>
        </div>

        <div className="max-w-2xl mx-auto space-y-4">
          {FAQS.map((item, index) => {
            const isOpen = open === index;
            return (
              <motion.div
                key={item.question}
                initial={false}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="group border border-white/20 rounded-none"
              >
                <button
                  onClick={() => toggle(index)}
                  className="flex w-full items-center justify-between px-6 py-4 text-left transition-colors"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${index}`}
                >
                  <h3 className="text-h3 font-heading font-bold text-midnight group-hover:text-champagne transition-colors flex-1 pr-4">
                    {item.question}
                  </h3>
                  {isOpen ? (
                    <ChevronUp size={16} className="text-champagne shrink-0" />
                  ) : (
                    <ChevronDown size={16} className="text-slate-500 shrink-0" />
                  )}
                </button>
                <AnimatePresence mode="wait">
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-6 pb-4"
                    >
                      <p className="text-slate-700 text-small leading-relaxed" id={`faq-${index}`}>
                        {item.answer}
                      </p>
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
};
