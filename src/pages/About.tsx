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
      <section className="container-section py-section">
        <div className="max-w-2xl mx-auto mb-16">
          <span className="eyebrow">About</span>
          <h1 className="text-display font-heading font-bold mb-8 text-balance">
            A technology partner for your business
          </h1>
          <p className="section-intro text-balance">
            VAYRON Technologies helps businesses improve their digital
            presence and operations through websites, e-commerce systems,
            custom software, business automation and ongoing technical
            support.
          </p>
        </div>

        <div className="bg-ivory text-midnight p-12 lg:p-20 border border-white/5 rounded-none mb-16">
          <h2 className="text-h1 font-heading font-bold mb-8">
            What we believe
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-h3 font-heading font-bold mb-3">
                Credibility without fabrication
              </h3>
              <p className="text-slate-700 text-small leading-relaxed mb-4">
                You will not find invented testimonials, fake statistics or
                borrowed client logos on this site. Every project is labelled
                honestly, and every claim we make is verifiable.
              </p>
              <h3 className="text-h3 font-heading font-bold mb-3 mt-6">
                Business outcomes first
              </h3>
              <p className="text-slate-700 text-small leading-relaxed">
                We speak to business owners and decision-makers, not just
                developers. Technology is a means to growth, efficiency and
                reliability — never an end in itself.
              </p>
            </div>
            <div>
              <h3 className="text-h3 font-heading font-bold mb-3">
                Restrained by design
              </h3>
              <p className="text-slate-700 text-small leading-relaxed mb-4">
                Our visual identity and our code share the same principle:
                restraint. No clichés, no excess, nothing that distracts from
                the work your technology needs to do.
              </p>
              <h3 className="text-h3 font-heading font-bold mb-3 mt-6">
                Built to last
              </h3>
              <p className="text-slate-700 text-small leading-relaxed">
                We build maintainable, performant systems that your team can
                understand and own after launch — not black boxes that require
                perpetual dependence.
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="bg-white/5 p-8 border border-white/10 rounded-none">
            <h3 className="text-h3 font-heading font-bold mb-4">Services</h3>
            <ul className="space-y-2 text-slate-400 text-small">
              <li>Website development</li>
              <li>E-commerce development</li>
              <li>Custom software development</li>
              <li>Business automation and AI integration</li>
              <li>Technical support and maintenance</li>
            </ul>
          </div>
          <div className="bg-white/5 p-8 border border-white/10 rounded-none">
            <h3 className="text-h3 font-heading font-bold mb-4">Markets</h3>
            <ul className="space-y-2 text-slate-400 text-small">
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
