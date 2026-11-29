import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PORTFOLIO } from "@/data/portfolio";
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

export const PortfolioPreview = () => (
  <section className="bg-ivory">
    <div className="container-section py-section">
      <Reveal className="mb-16 flex flex-wrap items-end justify-between gap-10">
        <div className="max-w-2xl">
          <span className="label">
            <span className="label-tick" />
            Selected work
          </span>
          <h2 className="mt-8 text-h1 font-extrabold text-balance">
            Work that speaks carefully.
          </h2>
          <p className="mt-6 max-w-lg text-body text-midnight/65">
            Every project is labelled truthfully. Items marked as concept
            demonstrations show capability, not live client work.
          </p>
        </div>
        <Link
          to="/work"
          className="group inline-flex items-center gap-3 font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-midnight/60 transition-colors duration-300 hover:text-midnight"
        >
          All work
          <span className="flex h-10 w-10 items-center justify-center border border-midnight/20 transition-all duration-300 group-hover:border-midnight group-hover:bg-midnight group-hover:text-ivory">
            <ArrowGlyph />
          </span>
        </Link>
      </Reveal>

      <ul className="border-t border-midnight/12">
        {PORTFOLIO.map((project, i) => (
          <li key={project.id} className="border-b border-midnight/12">
            <Reveal delay={i * 0.05}>
              <Link
                to="/work"
                className="group grid gap-5 py-9 transition-colors duration-300 hover:bg-midnight/[0.03] md:grid-cols-12 md:gap-8"
              >
                <span className="font-heading text-[11px] font-bold tracking-[0.2em] text-midnight/35 md:col-span-1">
                  0{i + 1}
                </span>

                <div className="md:col-span-4">
                  <h3 className="ulink font-heading text-h3 font-bold tracking-tight">
                    {project.title}
                  </h3>
                  <span className="mt-3 inline-block border border-champagne/50 px-2.5 py-1 font-heading text-[9px] font-bold uppercase tracking-[0.18em] text-midnight/60">
                    Concept demonstration
                  </span>
                </div>

                <p className="text-small text-midnight/60 md:col-span-5">
                  {project.description}
                </p>

                <div className="flex items-center justify-between gap-4 md:col-span-2 md:justify-end">
                  <span className="text-[11px] font-heading font-bold uppercase tracking-[0.14em] text-midnight/45">
                    View
                  </span>
                  <ArrowGlyph className="text-midnight/30 transition-all duration-300 group-hover:translate-x-1 group-hover:text-champagne" />
                </div>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  </section>
);