import { Reveal } from "@/components/ui/Reveal";

const STEPS = [
  {
    step: "01",
    title: "Discovery",
    body:
      "We learn your business, your market and the outcomes you need — no assumptions, no off-the-shelf pitches.",
  },
  {
    step: "02",
    title: "Proposal",
    body:
      "A clear scope, timeline and investment range before anything is built. You know exactly what you are buying.",
  },
  {
    step: "03",
    title: "Design & build",
    body:
      "Restrained design, clean code and regular check-ins. We build in the open so you can steer the direction.",
  },
  {
    step: "04",
    title: "Launch & support",
    body:
      "We deploy, test and hand over — then stay available for maintenance, optimisation and ongoing support.",
  },
];

export const HowWeWork = () => (
  <section className="bg-midnight text-ivory">
    <div className="container-section py-section">
      <Reveal className="mb-20 max-w-3xl">
        <span className="label label-on-dark">
          <span className="label-tick" />
          How we work
        </span>
        <h2 className="mt-8 text-h1 font-extrabold text-balance">
          A method, not a guess.
        </h2>
        <p className="mt-6 max-w-xl text-body text-ivory/60">
          A straightforward, transparent engagement built around your schedule
          and your decisions.
        </p>
      </Reveal>

      <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {STEPS.map((step, i) => (
          <Reveal key={step.step} delay={i * 0.08}>
            <div className="border-t border-ivory/15 pt-8">
              <span className="block font-heading text-5xl font-extrabold tracking-[-0.03em] text-champagne">
                {step.step}
              </span>
              <h3 className="mt-6 font-heading text-xl font-bold tracking-tight">
                {step.title}
              </h3>
              <p className="mt-4 text-small text-ivory/60">{step.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);