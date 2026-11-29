import { Reveal } from "@/components/ui/Reveal";

const POINTS = [
  {
    title: "Professional delivery. Business-first thinking.",
    body:
      "We speak to owners and decision-makers, not only to developers. Every decision is measured against growth, efficiency and reliability.",
  },
  {
    title: "Honest about our work.",
    body:
      "No invented testimonials, fake statistics or borrowed client logos. Projects are labelled honestly, and every claim we make is verifiable.",
  },
  {
    title: "Built to last.",
    body:
      "Maintainable, performant systems your team can understand and own after launch — not black boxes that require perpetual dependence.",
  },
  {
    title: "Restrained by design.",
    body:
      "Our visual identity and our code share one principle: restraint. Nothing that distracts from the work your technology must do.",
  },
];

export const WhyChoose = () => (
  <section className="bg-ivory">
    <div className="container-section py-section">
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-14">
        {/* Left: the statement */}
        <Reveal className="lg:col-span-5">
          <span className="label">
            <span className="label-tick" />
            Why VAYRON
          </span>
          <h2 className="mt-8 text-h1 font-extrabold text-balance">
            A partner that behaves like one.
          </h2>
          <p className="mt-6 max-w-md text-body text-midnight/65">
            You should not have to manage a supplier to get dependable
            technology. We take responsibility for the outcome, tell you the
            truth about it, and leave you with something you own.
          </p>
        </Reveal>

        {/* Right: the principles, separated by hairlines */}
        <div className="lg:col-span-7">
          <ul className="border-t border-midnight/12">
            {POINTS.map((point, i) => (
              <li key={point.title} className="border-b border-midnight/12">
                <Reveal delay={i * 0.06}>
                  <div className="flex gap-6 py-8">
                    <span className="font-heading text-[11px] font-bold tracking-[0.2em] text-champagne">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="font-heading text-h3 font-bold tracking-tight">
                        {point.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-small text-midnight/60">
                        {point.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);