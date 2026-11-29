import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SERVICE_OVERVIEW } from "@/data/services";
import { Reveal } from "@/components/ui/Reveal";

const ArrowGlyph = ({ className = "" }: { className?: string }) => (
  <svg
    width="18"
    height="18"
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

export const ServicesOverview = () => (
  <section className="bg-ivory">
    <div className="container-section py-section">
      <Reveal className="mb-16 max-w-3xl">
        <span className="label">
          <span className="label-tick" />
          What we do
        </span>
        <h2 className="mt-8 text-h1 font-extrabold text-balance">
          Four disciplines, one standard of execution.
        </h2>
        <p className="mt-6 max-w-xl text-body text-midnight/65">
          From a first credible web presence to intelligent systems that run
          your operations — each engagement is scoped around the outcome you
          need, not a package we want to sell.
        </p>
      </Reveal>

      {/* Editorial index — rows separated by hairlines, not cards */}
      <ul className="border-t border-midnight/12">
        {SERVICE_OVERVIEW.map((service, i) => (
          <li key={service.id} className="border-b border-midnight/12">
            <Link
              to={`/services#${service.id}`}
              className="group grid items-baseline gap-4 py-9 md:grid-cols-12 md:gap-8"
            >
              <span className="font-heading text-[11px] font-bold tracking-[0.2em] text-midnight/35 md:col-span-1">
                0{i + 1}
              </span>
              <h3 className="ulink font-heading text-h2 font-bold tracking-tight transition-transform duration-300 md:col-span-5 md:group-hover:translate-x-1">
                {service.title}
              </h3>
              <p className="text-small text-midnight/60 md:col-span-5">
                {service.tagline}
              </p>
              <span className="hidden justify-self-end md:col-span-1 md:block">
                <span className="flex h-10 w-10 items-center justify-center border border-midnight/20 text-midnight/60 transition-all duration-300 group-hover:border-midnight group-hover:bg-midnight group-hover:text-ivory">
                  <ArrowGlyph />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);