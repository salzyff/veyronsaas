import { motion } from "framer-motion";

const POINTS = [
  {
    title: "Professional delivery. Business-first thinking.",
    body:
      "We speak to business owners and decision-makers, not just developers. Every decision is measured against growth, efficiency and reliability.",
  },
  {
    title: "Honest about our work.",
    body:
      "You will find no invented testimonials, fake statistics or borrowed client logos here. Projects are labelled honestly, and claims are verifiable.",
  },
  {
    title: "Built to last.",
    body:
      "We build maintainable, performant systems that your team can understand and own after launch — not black boxes that require perpetual dependence.",
  },
  {
    title: "Restrained by design.",
    body:
      "Our visual identity and our code share the same principle: restraint. No clichés, no excess, nothing that distracts from the work your technology needs to do.",
  },
];

export const WhyChoose = () => (
  <section className="bg-[#0F1726]">
    <div className="container-section px-6">
      <div className="mx-auto text-center max-w-4xl mb-24">
        <span className="eyebrow text-champagne">Why VAYRON</span>
        <h2 className="text-h1 font-heading font-bold mb-8 text-balance tracking-tight">
          A technology partner for serious business
        </h2>
      </div>

      <div className="space-y-16 max-w-4xl mx-auto">
        {POINTS.map((point, i) => (
          <motion.div
            key={point.title}
            whileHover={{ x: -8 }}
            className="flex gap-8 items-start border-l-2 border-champagne pl-8"
          >
            <div className="shrink-0 w-9 h-9 rounded-none flex items-center justify-center bg-champagne text-midnight font-heading font-bold text-sm">
              {String.fromCharCode(65 + i)}
            </div>
            <div>
              <h3 className="text-h3 font-heading font-bold mb-4 tracking-tight text-ivory">
                {point.title}
              </h3>
              <p className="text-small text-slate-400 leading-relaxed">
                {point.body}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
