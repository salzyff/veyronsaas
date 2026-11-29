import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import React from "react";
import { FAQS } from "@/data/faq";
import { Reveal } from "@/components/ui/Reveal";

export const FAQ = () => {
  const [open, setOpen] = React.useState<number | null>(0);

  const toggle = (index: number) => {
    setOpen(open === index ? null : index);
  };

  return (
    <section className="bg-ivory">
      <div className="container-section py-section">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-14">
          {/* Left: intro */}
          <Reveal className="lg:col-span-4">
            <span className="label">
              <span className="label-tick" />
              Questions
            </span>
            <h2 className="mt-8 text-h1 font-extrabold text-balance">
              Straight answers.
            </h2>
            <p className="mt-6 max-w-sm text-body text-midnight/65">
              For decision-makers weighing a project with VAYRON. If something
              is missing, ask us directly.
            </p>
          </Reveal>

          {/* Right: accordion */}
          <div className="lg:col-span-8">
            <ul className="border-t border-midnight/12">
              {FAQS.map((item, index) => {
                const isOpen = open === index;
                return (
                  <li key={item.question} className="border-b border-midnight/12">
                    <button
                      onClick={() => toggle(index)}
                      className="group flex w-full items-start gap-6 py-7 text-left"
                      aria-expanded={isOpen}
                      aria-controls={`faq-${index}`}
                    >
                      <span className="mt-1 font-heading text-[11px] font-bold tracking-[0.2em] text-midnight/35">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="flex-1 font-heading text-h3 font-bold tracking-tight transition-colors duration-300 group-hover:text-midnight/70">
                        {item.question}
                      </h3>
                      <span className="mt-0.5 shrink-0 text-midnight/45 transition-colors duration-300 group-hover:text-midnight">
                        {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                      </span>
                    </button>
                    <AnimatePresence mode="wait">
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <p
                            id={`faq-${index}`}
                            className="max-w-2xl pb-8 pl-[3.25rem] text-small text-midnight/65"
                          >
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};