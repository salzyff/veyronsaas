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
      <div className="container-section px-6">
        <div className="mx-auto text-center max-w-4xl mb-20">
          <span className="eyebrow text-midnight">Questions</span>
          <h2 className="text-h1 font-heading font-bold mb-6 text-balance tracking-tight">
            Frequently asked questions
          </h2>
          <p className="text-slate-700 text-small mb-0">
            Straight answers for decision-makers considering a project with
            VAYRON.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-5">
          {FAQS.map((item, index) => {
            const isOpen = open === index;
            return (
              <motion.div
                key={item.question}
                initial={false}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="group border border-white/10 rounded-none"
              >
                <button
                  onClick={() => toggle(index)}
                  className="flex w-full items-center justify-between px-8 py-6 text-left transition-colors"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${index}`}
                >
                  <h3 className="text-h3 font-heading font-bold text-midnight group-hover:text-champagne transition-colors flex-1 pr-8 tracking-tight">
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
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-8 pb-8"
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
