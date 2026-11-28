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
  <section className="bg-ivory text-midnight">
    <div className="container-section">
      <div className="max-w-2xl mx-auto">
        <span className="eyebrow text-midnight">Why VAYRON</span>
        <h2 className="text-h2 font-heading font-bold mb-8 text-balance">
          A technology partner for serious business
        </h2>
        <div className="space-y-8">
          {POINTS.map((point, i) => (
            <motion.div
              key={point.title}
              whileHover={{ x: -10 }}
              className="flex gap-4 items-start"
            >
              <div
                className="flex shrink-0 items-center justify-center w-10 h-10 rounded-none bg-champagne text-midnight font-heading font-bold text-sm"
              >
                {String.fromCharCode(65 + i)}
              </div>
              <div>
                <h3 className="text-h3 font-heading font-bold mb-1">
                  {point.title}
                </h3>
                <p className="text-slate-700 text-small leading-relaxed">
                  {point.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
