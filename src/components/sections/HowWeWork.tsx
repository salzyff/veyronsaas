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
      <div className="mx-auto text-center max-w-4xl mb-20">
        <span className="eyebrow">Our process</span>
        <h2 className="text-h1 font-heading font-bold mb-6 text-balance tracking-tight">
          How we work with you
        </h2>
        <p className="section-intro">
          A straightforward, transparent process built around your schedule and
          your decisions.
        </p>
      </div>

      <div className="relative">
        <div className="hidden lg:block absolute left-[calc(50%-0.5px)] top-0 bottom-0 w-[1px] bg-white/5" />

        <div className="grid lg:grid-cols-4 gap-8">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.step}
              whileHover={{ y: -6 }}
              className="relative pl-12 lg:pl-0"
            >
              <div className="absolute -left-4 lg:static -top-1 lg:top-0 w-9 h-9 rounded-none border border-champagne text-champagne font-heading font-bold text-xs flex items-center justify-center lg:relative lg:left-auto lg:-top-4">
                {step.step}
              </div>
              <span className="block text-h3 font-heading font-bold mb-3">
                {step.title}
              </span>
              <p className="text-slate-400 text-small leading-relaxed">
                {step.body}
              </p>
              {i < STEPS.length - 1 && (
                <div className="mt-10 flex items-center lg:mt-0 lg:h-full lg:flex-col lg:items-start">
                  <ArrowRight size={16} className="text-slate-600 shrink-0 lg:mb-2" />
                  <div className="flex-1 h-[1px] bg-white/5 mx-2 lg:w-[1px] lg:h-[3rem] lg:mx-0 lg:my-2" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
