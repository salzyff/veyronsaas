import { Link } from "react-router-dom";
import { PORTFOLIO } from "@/data/portfolio";

export const PortfolioPreview = () => (
  <section className="bg-midnight">
    <div className="container-section px-6">
      <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
        <div className="max-w-xl">
          <span className="eyebrow">Selected work</span>
          <h2 className="text-h1 font-heading font-bold mb-6 text-balance tracking-tight">
            Work built to perform
          </h2>
          <p className="text-slate-400 text-small max-w-lg">
            Every project below is clearly labelled. Items marked "Concept
            demonstration" are capability explorations, not live client work.
          </p>
        </div>
        <Link to="/work">
          <span className="text-champagne text-[11px] font-heading font-semibold tracking-widest uppercase flex items-center gap-1.5 hover:text-ivory transition-colors">
            View all work <span className="text-[10px]">→</span>
          </span>
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-10">
        {PORTFOLIO.map((project) => (
          <article
            key={project.id}
            className="group relative p-8 border border-white/10 bg-white/5 rounded-none hover:border-champagne/40 transition-colors"
          >
            <span className="inline-flex items-center gap-1.5 mb-5 text-[10px] font-heading font-semibold tracking-widest uppercase text-champagne">
              Concept demonstration
            </span>
            <Link to="/work" className="text-slate-400 hover:text-ivory transition-colors block mb-4">
              View project →
            </Link>
            <h3 className="text-h3 font-heading font-bold mb-3 group-hover:text-champagne transition-colors tracking-tight">
              {project.title}
            </h3>
            <p className="text-slate-400 text-small mb-6 leading-relaxed">
              {project.description}
            </p>
            <ul className="space-y-1.5 text-[11px] text-slate-500 font-heading tracking-wide uppercase">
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
