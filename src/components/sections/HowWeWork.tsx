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
    <div className="container-section">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="eyebrow">Our process</span>
        <h2 className="text-h2 font-heading font-bold mb-4 text-balance">
          How we work with you
        </h2>
        <p className="section-intro">
          A straightforward, transparent process built around your schedule and
          your decisions.
        </p>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {STEPS.map((step, i) => (
          <motion.div
            key={step.step}
            whileHover={{ y: -4 }}
            className="flex flex-col gap-4"
          >
            <div className="flex items-center gap-3">
              <div className="flex shrink-0 items-center justify-center w-10 h-10 rounded-none border border-white/10 text-champagne font-heading font-bold text-sm">
                {step.step}
              </div>
              <span className="text-h3 font-heading font-bold">
                {step.title}
              </span>
            </div>
            <p className="text-slate-400 text-small leading-relaxed">
              {step.body}
            </p>
            {i < STEPS.length - 1 && (
              <div className="mt-8 flex items-center">
                <ArrowRight size={16} className="text-slate-600 shrink-0" />
                <div className="flex-1 h-[1px] bg-white/5 mx-2" />
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
