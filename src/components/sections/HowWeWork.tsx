import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Discovery",
    body:
      "We learn about your business, your market and the outcomes you want to achieve — no assumptions, no off-the-shelf pitches.",
  },
  {
    step: "02",
    title: "Proposal",
    body:
      "You receive a clear scope, timeline and investment range before anything is built. You know exactly what you are buying.",
  },
  {
    step: "03",
    title: "Design & build",
    body:
      "Restrained design, clean code and regular check-ins. We build in the open so you can steer the direction as it takes shape.",
  },
  {
    step: "04",
    title: "Launch & support",
    body:
      "We deploy, test and hand over — then stay available for maintenance, optimisation and ongoing support.",
  },
];

export const HowWeWork = () => (
  <section className="bg-midnight">
    <div className="container-section px-6">
      <div className="mx-auto text-center max-w-4xl mb-24">
        <span className="eyebrow">Our process</span>
        <h2 className="text-h1 font-heading font-bold mb-8 text-balance tracking-tight">
          How we work with you
        </h2>
        <p className="section-intro text-slate-400 mb-0">
          A straightforward, transparent process built around your schedule and
          your decisions.
        </p>
      </div>

      <div className="relative max-w-4xl mx-auto">
        <div className="hidden lg:block absolute left-[calc(50%-0.5px)] top-0 bottom-0 w-[1px] bg-white/5" />

        <div className="grid lg:grid-cols-4 gap-12">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.step}
              whileHover={{ y: -6 }}
              className="relative pl-16 lg:pl-0"
            >
              <div className="absolute -left-4 lg:static -top-1 lg:top-0 w-8 h-8 rounded-none border border-champagne text-champagne font-heading font-bold text-[10px] flex items-center justify-center lg:relative lg:left-auto lg:-top-4">
                {step.step}
              </div>
              <span className="block text-h3 font-heading font-bold mb-5 tracking-tight">
                {step.title}
              </span>
              <p className="text-small text-slate-400 leading-relaxed">
                {step.body}
              </p>
              {i < STEPS.length - 1 && (
                <div className="mt-14 flex items-center lg:mt-0 lg:h-full lg:flex-col lg:items-start">
                  <ArrowRight size={16} className="text-slate-600 shrink-0 lg:mb-3" />
                  <div className="flex-1 h-[1px] bg-white/5 mx-4 lg:w-[1px] lg:h-[3.5rem] lg:mx-0 lg:my-2" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
