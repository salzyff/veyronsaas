import { Link } from "react-router-dom";
import { PORTFOLIO } from "@/data/portfolio";

export const PortfolioPreview = () => (
  <section className="bg-midnight">
    <div className="container-section">
      <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-12">
        <div>
          <span className="eyebrow">Selected work</span>
          <h2 className="text-h2 font-heading font-bold mb-4 text-balance">
            Work built to perform
          </h2>
          <p className="text-slate-400 text-small max-w-lg">
            Every project below is clearly labelled. Items marked
            "Demonstration" are concept explorations, not live client work.
          </p>
        </div>
        <Link to="/work">
          <span className="text-champagne text-xs font-heading font-semibold tracking-widest uppercase flex items-center gap-1">
            View all work <span className="text-[10px]">→</span>
          </span>
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {PORTFOLIO.map((project) => (
          <div
            key={project.id}
            className="group relative p-6 bg-white/5 border border-white/10 rounded-none hover:border-champagne/40 transition-colors"
          >
            <div className="flex justify-between items-start mb-4">
              <span className="text-[10px] font-heading font-semibold tracking-widest uppercase text-champagne">
                Demonstration
              </span>
              <Link to="/work" className="text-slate-400 hover:text-ivory transition-colors">
                View project
              </Link>
            </div>
            <h3 className="text-h3 font-heading font-bold mb-2 group-hover:text-champagne transition-colors">
              {project.title}
            </h3>
            <p className="text-slate-400 text-small mb-4 leading-relaxed">
              {project.description}
            </p>
            <ul className="space-y-1 text-[11px] text-slate-500 font-heading tracking-wide uppercase">
              {project.services.map((s) => (
                <li key={s} className="flex items-center gap-1">
                  <span className="w-px h-3 bg-champagne" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);
