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
    <section className="bg-[#0F1726]">
      <div className="container-section px-6">
        <div className="mx-auto text-center max-w-4xl mb-24">
          <span className="eyebrow text-champagne">Questions</span>
          <h2 className="text-h1 font-heading font-bold mb-8 text-balance tracking-tight">
            Frequently asked questions
          </h2>
          <p className="text-small text-slate-400 mb-0">
            Straight answers for decision-makers considering a project with
            VAYRON.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          {FAQS.map((item, index) => {
            const isOpen = open === index;
            return (
              <motion.div
                key={item.question}
                initial={false}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="group border border-white/5 elegant-card hover:border-champagne/40"
              >
                <button
                  onClick={() => toggle(index)}
                  className="flex w-full items-center justify-between px-10 py-8 text-left transition-colors duration-300"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${index}`}
                >
                  <h3 className="text-h3 font-heading font-bold text-ivory group-hover:text-champagne transition-colors duration-300 flex-1 pr-10 tracking-tight">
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
                      className="px-10 pb-10"
                    >
                      <p className="text-small text-slate-400 leading-relaxed" id={`faq-${index}`}>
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
