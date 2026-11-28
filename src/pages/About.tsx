import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/ui/SEO";
import { SITE_CONFIG } from "@/config/site";

export const About = () => (
  <div className="min-h-screen flex flex-col bg-midnight text-ivory">
    <SEO
      title="About — VAYRON Technologies"
      description="About VAYRON Technologies: a technology partner helping businesses improve their digital presence and operations."
      path="/about"
    />
    <Navbar />
    <main className="flex-grow">
      <section className="container-section px-6">
        <div className="mx-auto text-center max-w-4xl mb-32">
          <span className="eyebrow">About</span>
          <h1 className="text-h1 font-heading font-bold mb-10 text-balance tracking-tight">
            A technology partner for your business
          </h1>
          <p className="section-intro text-slate-400 mb-0 text-balance">
            VAYRON Technologies helps businesses improve their digital
            presence and operations through websites, e-commerce systems,
            custom software, business automation and ongoing technical
            support.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-start mb-32">
          <div>
            <h2 className="text-h1 font-heading font-bold mb-10 tracking-tight">
              What we believe
            </h2>
            <div className="space-y-16">
              <div>
                <h3 className="text-h3 font-heading font-bold mb-5 tracking-tight text-ivory">
                  Credibility without fabrication
                </h3>
                <p className="text-small text-slate-400 leading-relaxed">
                  You will not find invented testimonials, fake statistics or
                  borrowed client logos on this site. Every project is labelled
                  honestly, and every claim we make is verifiable.
                </p>
              </div>
              <div>
                <h3 className="text-h3 font-heading font-bold mb-5 tracking-tight text-ivory">
                  Business outcomes first
                </h3>
                <p className="text-small text-slate-400 leading-relaxed">
                  We speak to business owners and decision-makers, not just
                  developers. Technology is a means to growth, efficiency and
                  reliability — never an end in itself.
                </p>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-h1 font-heading font-bold mb-10 tracking-tight">
              Restrained by design
            </h2>
            <div className="space-y-16">
              <div>
                <h3 className="text-h3 font-heading font-bold mb-5 tracking-tight text-ivory">
                  Built to last
                </h3>
                <p className="text-small text-slate-400 leading-relaxed">
                  We build maintainable, performant systems that your team can
                  understand and own after launch — not black boxes that
                  require perpetual dependence.
                </p>
              </div>
              <div>
                <h3 className="text-h3 font-heading font-bold mb-5 tracking-tight text-ivory">
                  Honest positioning
                </h3>
                <p className="text-small text-slate-400 leading-relaxed">
                  We are a technology partner, not a freelance shop. Our focus
                  is on professional delivery and business-first thinking —
                  nothing more, nothing less.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          <div className="p-16 elegant-card border-white/5">
            <h3 className="text-h3 font-heading font-bold mb-8 tracking-tight text-ivory">
              Services
            </h3>
            <ul className="space-y-5 text-small text-slate-400">
              <li>Website development</li>
              <li>E-commerce development</li>
              <li>Custom software development</li>
              <li>Business automation and AI integration</li>
              <li>Technical support and maintenance</li>
            </ul>
          </div>
          <div className="p-16 elegant-card border-white/5">
            <h3 className="text-h3 font-heading font-bold mb-8 tracking-tight text-ivory">
              Markets
            </h3>
            <ul className="space-y-5 text-small text-slate-400">
              {SITE_CONFIG.contact.markets.map((m) => (
                <li key={m}>{m}</li>
              ))}
              <li>International</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);
