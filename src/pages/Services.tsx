import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SERVICES } from "@/data/services";
import { SEO } from "@/components/ui/SEO";
import { Link } from "react-router-dom";

const ArrowIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="shrink-0"
  >
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

export const Services = () => (
  <div className="min-h-screen flex flex-col bg-midnight text-ivory">
    <SEO
      title="Services — VAYRON Technologies"
      description="Digital experiences, e-commerce solutions, intelligent business systems and technology support. See what VAYRON Technologies can build for your business."
      path="/services"
    />
    <Navbar />
    <main className="flex-grow">
      <section className="container-section px-6">
        <div className="mx-auto text-center max-w-4xl mb-32">
          <span className="eyebrow">Services</span>
          <h1 className="text-h1 font-heading font-bold mb-10 text-balance tracking-tight">
            Technology built around your business
          </h1>
          <p className="section-intro text-slate-400 mb-0">
            Four service categories, each designed around a distinct business
            need. Choose the one that matches where you are today.
          </p>
        </div>

        {SERVICES.map((category) => (
          <section key={category.id} id={category.id} className="mb-32">
            <div className="grid lg:grid-cols-12 gap-16 items-start">
              <div className="lg:col-span-4 order-2 lg:order-1">
                <span className="block text-[11px] font-heading font-bold tracking-widest uppercase text-champagne mb-8">
                  {category.id.replace(/-/g, " ")}
                </span>
                <h2 className="text-h1 font-heading font-bold mb-10 tracking-tight">
                  {category.title}
                </h2>
                <p className="text-body max-w-lg mb-12 leading-relaxed">
                  {category.summary}
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-champagne text-[11px] font-heading font-bold tracking-widest hover:text-ivory transition-colors duration-300"
                >
                  Discuss {category.title} <ArrowIcon />
                </Link>
              </div>
              <div className="lg:col-span-8 order-1 lg:order-2">
                <ul className="space-y-10">
                  {category.items.map((item) => (
                    <li key={item.title} className="flex gap-6 items-start">
                      <span
                        className="flex shrink-0 items-center justify-center w-5 h-5 rounded-none border border-champagne text-champagne text-[10px] font-heading font-bold leading-none"
                      >
                        •
                      </span>
                      <div>
                        <span className="font-heading font-semibold text-ivory block mb-2 tracking-tight">
                          {item.title}
                        </span>
                        <span className="text-small text-slate-400 block leading-relaxed">
                          {item.description}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        ))}
      </section>
    </main>
    <Footer />
  </div>
);
