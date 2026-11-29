import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/ui/SEO";
import { PageIntro } from "@/components/ui/PageIntro";
import { Reveal } from "@/components/ui/Reveal";
import { SITE_CONFIG } from "@/config/site";

const BELIEFS = [
  {
    title: "Credibility without fabrication",
    body:
      "You will not find invented testimonials, fake statistics or borrowed client logos on this site. Every project is labelled honestly, and every claim we make is verifiable.",
  },
  {
    title: "Business outcomes first",
    body:
      "We speak to business owners and decision-makers, not only to developers. Technology is a means to growth, efficiency and reliability — never an end in itself.",
  },
  {
    title: "Restrained by design",
    body:
      "Our visual identity and our code share one principle: restraint. No clichés, no excess, nothing that distracts from the work your technology must do.",
  },
  {
    title: "Built to last",
    body:
      "We build maintainable, performant systems your team can understand and own after launch — not black boxes that require perpetual dependence.",
  },
];

const SERVICE_LIST = [
  "Website development",
  "E-commerce development",
  "Custom software development",
  "Business automation and AI integration",
  "Technical support and maintenance",
];

export const About = () => (
  <div className="min-h-screen bg-ivory text-midnight">
    <SEO
      title="About — VAYRON Technologies"
      description="About VAYRON Technologies: a technology partner helping businesses improve their digital presence and operations."
      path="/about"
    />
    <Navbar />
    <main>
      <PageIntro
        eyebrow="About"
        title="A technology partner for your business."
        description="VAYRON Technologies helps businesses improve their digital presence and operations through websites, e-commerce systems, custom software, business automation and ongoing technical support."
      />

      {/* Beliefs — numbered editorial rows */}
      <div className="container-section pb-24">
        <Reveal className="mb-12 max-w-2xl">
          <span className="label">
            <span className="label-tick" />
            What we believe
          </span>
          <h2 className="mt-8 text-h1 font-extrabold text-balance">
            Four commitments we work to.
          </h2>
        </Reveal>

        <ul className="border-t border-midnight/12">
          {BELIEFS.map((belief, i) => (
            <li key={belief.title} className="border-b border-midnight/12">
              <Reveal delay={i * 0.06}>
                <div className="grid gap-4 py-9 md:grid-cols-12 md:gap-8">
                  <span className="font-heading text-[11px] font-bold tracking-[0.2em] text-champagne md:col-span-1">
                    0{i + 1}
                  </span>
                  <h3 className="font-heading text-h3 font-bold tracking-tight md:col-span-4">
                    {belief.title}
                  </h3>
                  <p className="text-small text-midnight/60 md:col-span-7">
                    {belief.body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      {/* Capability + reach */}
      <div className="container-section pb-28">
        <div className="grid gap-12 md:grid-cols-2">
          <Reveal>
            <div className="border border-midnight/12 p-10">
              <h3 className="label mb-8">
                <span className="label-tick" />
                Capability
              </h3>
              <ul className="space-y-4">
                {SERVICE_LIST.map((s) => (
                  <li
                    key={s}
                    className="flex items-center gap-4 border-b border-midnight/8 pb-4 text-small text-midnight/70 last:border-0 last:pb-0"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 shrink-0 bg-champagne"
                    />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="border border-midnight/12 p-10">
              <h3 className="label mb-8">
                <span className="label-tick" />
                Markets
              </h3>
              <ul className="space-y-4">
                {[...SITE_CONFIG.contact.markets, "International"].map((m) => (
                  <li
                    key={m}
                    className="flex items-center gap-4 border-b border-midnight/8 pb-4 text-small text-midnight/70 last:border-0 last:pb-0"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 shrink-0 bg-champagne"
                    />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);