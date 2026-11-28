import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SERVICES } from "@/data/services";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SEO } from "@/components/ui/SEO";

export const Services = () => (
  <div className="min-h-screen flex flex-col bg-midnight text-ivory">
    <SEO
      title="Services — VAYRON Technologies"
      description="Digital experiences, e-commerce solutions, intelligent business systems and technology support. See what VAYRON Technologies can build for your business."
      path="/services"
    />
    <Navbar />
    <main className="flex-grow">
      <section className="container-section py-section">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <span className="eyebrow">Services</span>
          <h1 className="text-display font-heading font-bold mb-6 text-balance">
            Technology built around your business
          </h1>
          <p className="section-intro">
            Four service categories, each designed around a distinct business
            need. Choose the one that matches where you are today.
          </p>
        </div>

        <div className="space-y-16">
          {SERVICES.map((category) => (
            <section
              key={category.id}
              id={category.id}
              className="bg-ivory text-midnight p-12 lg:p-16 border border-white/5 rounded-none"
            >
              <div className="grid md:grid-cols-12 gap-12">
                <div className="md:col-span-3">
                  <span className="text-[11px] font-heading font-semibold tracking-widest uppercase text-champagne mb-3 block">
                    {category.id.replace(/-/g, " ")}
                  </span>
                  <h2 className="text-h1 font-heading font-bold mb-6">
                    {category.title}
                  </h2>
                  <Link to="/contact" className="inline-flex items-center gap-2 text-champagne text-xs font-heading font-semibold tracking-widest hover:text-ivory transition-colors">
                    Discuss {category.title} <ArrowRight size={16} className="shrink-0" />
                  </Link>
                </div>
                <div className="md:col-span-9">
                  <p className="text-body text-slate-700 mb-8 leading-relaxed max-w-xl">
                    {category.summary}
                  </p>
                  <ul className="space-y-4">
                    {category.items.map((item) => (
                      <li key={item.title} className="flex gap-3 items-start">
                        <span className="flex shrink-0 items-center justify-center w-5 h-5 rounded-none border border-champagne text-champagne text-[10px] font-heading font-bold leading-none">
                          •
                        </span>
                        <div>
                          <span className="font-heading font-semibold">
                            {item.title}
                          </span>
                          <span className="text-slate-600 text-small block mt-0.5">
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
        </div>
      </section>
    </main>
    <Footer />
  </div>
);
