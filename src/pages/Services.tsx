import { Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SERVICES } from "@/data/services";
import { SEO } from "@/components/ui/SEO";
import { PageIntro } from "@/components/ui/PageIntro";
import { Reveal } from "@/components/ui/Reveal";

const ArrowGlyph = ({ className = "" }: { className?: string }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M5 12h14" />
    <path d="M13 6l6 6-6 6" />
  </svg>
);

export const Services = () => (
  <div className="min-h-screen bg-ivory text-midnight">
    <SEO
      title="Services — VAYRON Technologies"
      description="Digital experiences, e-commerce solutions, intelligent business systems and technology support. See what VAYRON Technologies can build for your business."
      path="/services"
    />
    <Navbar />
    <main>
      <PageIntro
        eyebrow="Services"
        title="Technology built around your business."
        description="Four service categories, each designed around a distinct business need. Choose the one that matches where you are today — or start with the conversation and we will tell you."
      />

      {/* Category sections — hairline-separated editorial blocks */}
      <div className="container-section pb-28">
        {SERVICES.map((category, index) => (
          <section
            key={category.id}
            id={category.id}
            className="border-t border-midnight/12 py-16 first:border-t-0 md:py-20"
          >
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Left: identity */}
              <Reveal className="lg:col-span-4">
                <div className="lg:sticky lg:top-32">
                  <span className="font-heading text-[11px] font-bold tracking-[0.22em] text-champagne">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-5 font-heading text-h1 font-extrabold tracking-tight">
                    {category.title}
                  </h2>
                  <p className="mt-5 max-w-sm text-body text-midnight/65">
                    {category.summary}
                  </p>
                  <Link
                    to="/contact"
                    className="ulink mt-8 inline-flex items-center gap-2 font-heading text-[11px] font-bold uppercase tracking-[0.18em]"
                  >
                    Discuss {category.title}
                    <ArrowGlyph className="text-champagne" />
                  </Link>
                </div>
              </Reveal>

              {/* Right: the deliverables */}
              <div className="lg:col-span-8">
                <ul className="border-t border-midnight/12">
                  {category.items.map((item) => (
                    <li
                      key={item.title}
                      className="border-b border-midnight/12 py-7"
                    >
                      <div className="flex gap-5">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1 w-1 shrink-0 bg-champagne"
                        />
                        <div>
                          <h3 className="font-heading text-h3 font-bold tracking-tight">
                            {item.title}
                          </h3>
                          <p className="mt-2 max-w-xl text-small text-midnight/60">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        ))}
      </div>
    </main>
    <Footer />
  </div>
);