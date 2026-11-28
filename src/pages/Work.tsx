import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Link } from "react-router-dom";
import {
  PORTFOLIO_CATEGORIES,
  POTENTIAL_PROJECTS,
  type ProjectStatus,
} from "@/data/portfolio";
import { SEO } from "@/components/ui/SEO";

const STATUS_LABEL: Record<ProjectStatus, { label: string }> = {
  "client-project": { label: "Client project" },
  "internal-product": { label: "Internal product" },
  "concept-demonstration": { label: "Concept demonstration" },
};

const STATUS_COLOR: Record<ProjectStatus, string> = {
  "client-project": "bg-champagne/10 border-champagne/30 text-champagne",
  "internal-product": "bg-white/10 border-white/20 text-slate-300",
  "concept-demonstration": "bg-champagne/10 border-champagne/30 text-champagne",
};

const STATUS_ICON: Record<ProjectStatus, string> = {
  "client-project": "✓",
  "internal-product": "●",
  "concept-demonstration": "◇",
};

export const Work = () => (
  <div className="min-h-screen flex flex-col bg-midnight text-ivory">
    <SEO
      title="Work — VAYRON Technologies"
      description="Selected projects from VAYRON Technologies. Concept demonstrations are labelled honestly; verified client work is added as engagements are confirmed."
      path="/work"
    />
    <Navbar />
    <main className="flex-grow">
      <section className="container-section px-6">
        <div className="mx-auto text-center max-w-4xl mb-24">
          <span className="eyebrow">Work</span>
          <h1 className="text-h1 font-heading font-bold mb-8 text-balance tracking-tight">
            Selected projects
          </h1>
          <p className="section-intro text-slate-400 mb-0">
            Projects are presented transparently. Items marked "Concept
            demonstration" are capability explorations, not live client work.
            Client projects and internal products are added only when they can
            be shared publicly.
          </p>
        </div>

        {PORTFOLIO_CATEGORIES.map((category) => (
          <section key={category.id} className="mb-28">
            <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-14">
              <div>
                <h2 className="text-h1 font-heading font-bold mb-5 tracking-tight">
                  {category.title}
                </h2>
                <p className="text-slate-400 text-small max-w-lg mb-0">
                  {category.description}
                </p>
              </div>
            </div>

            {category.projects.length === 0 ? (
              <div className="p-12 rounded-none border border-white/10 bg-white/5 text-center max-w-lg mx-auto">
                <p className="text-slate-400 text-small leading-relaxed">
                  No {category.title.toLowerCase()} available for public
                  showcase at this time.
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
                {category.projects.map((project) => {
                  const status = STATUS_LABEL[project.status];
                  return (
                    <article
                      key={project.id}
                      className="group p-10 border border-white/10 bg-white/5 rounded-none hover:border-champagne/40 transition-colors flex flex-col"
                    >
                      <div className="flex justify-between items-start mb-6">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-none border ${STATUS_COLOR[project.status]} text-[10px] font-heading font-semibold tracking-widest`}
                        >
                          {STATUS_ICON[project.status]} {status.label}
                        </span>
                        <Link
                          to="/work"
                          className="text-slate-400 hover:text-ivory transition-colors text-[11px] font-heading font-semibold tracking-widest"
                          aria-label={`View ${project.title}`}
                        >
                          View project →
                        </Link>
                      </div>
                      <h3 className="text-h3 font-heading font-bold mb-4 group-hover:text-champagne transition-colors tracking-tight">
                        {project.title}
                      </h3>
                      <p className="text-slate-400 text-small mb-8 leading-relaxed flex-grow">
                        {project.description}
                      </p>
                      <ul className="mt-auto space-y-2">
                        {project.services.map((s) => (
                          <li
                            key={s}
                            className="flex items-center gap-1.5 text-[11px] text-slate-500 font-heading tracking-wide uppercase"
                          >
                            <span className="w-px h-3 bg-champagne" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        ))}

        <div className="mt-32 border-t border-white/10 pt-20">
          <h2 className="text-h3 font-heading font-bold mb-8 tracking-tight">
            Coming soon — verified client work
          </h2>
          <p className="text-slate-400 text-small mb-10 max-w-lg">
            The following projects are in discussion and will be showcased here
            once verified:
          </p>
          <ul className="space-y-3 text-slate-400 text-small max-w-lg">
            {POTENTIAL_PROJECTS.map((p) => (
              <li key={p} className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);
