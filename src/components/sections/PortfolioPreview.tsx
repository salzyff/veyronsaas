import { Link } from "react-router-dom";
import { PORTFOLIO } from "@/data/portfolio";

export const PortfolioPreview = () => (
  <section className="bg-midnight">
    <div className="container-section px-6">
      <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-24">
        <div className="max-w-xl">
          <span className="eyebrow">Selected work</span>
          <h2 className="text-h1 font-heading font-bold mb-8 text-balance tracking-tight">
            Work built to perform
          </h2>
          <p className="text-small text-slate-400 max-w-lg mb-0">
            Every project below is clearly labelled. Items marked "Concept
            demonstration" are capability explorations, not live client work.
          </p>
        </div>
        <Link to="/work">
          <span className="text-champagne text-[11px] font-heading font-bold tracking-widest uppercase flex items-center gap-1.5 hover:text-ivory transition-colors duration-300">
            View all work <span className="text-[10px]">→</span>
          </span>
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-12">
        {PORTFOLIO.map((project) => (
          <article
            key={project.id}
            className="group p-12 elegant-card hover:border-champagne/50"
          >
            <span className="inline-flex items-center gap-1.5 mb-8 text-[10px] font-heading font-bold tracking-widest uppercase text-champagne">
              Concept demonstration
            </span>
            <Link to="/work" className="text-slate-400 hover:text-ivory transition-colors duration-300 block mb-6 text-[12px] font-heading font-bold tracking-widest">
              View project →
            </Link>
            <h3 className="text-h3 font-heading font-bold mb-6 group-hover:text-champagne transition-colors duration-300 tracking-tight">
              {project.title}
            </h3>
            <p className="text-small text-slate-400 mb-8 leading-relaxed">
              {project.description}
            </p>
            <ul className="space-y-2 text-[11px] text-slate-500 font-heading tracking-wide uppercase">
              {project.services.map((s) => (
                <li key={s} className="flex items-center gap-1.5">
                  <span className="w-px h-3 bg-champagne" />
                  {s}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);
