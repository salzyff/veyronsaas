import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Link } from "react-router-dom";
import {
  PORTFOLIO_CATEGORIES,
  POTENTIAL_PROJECTS,
  type ProjectStatus,
} from "@/data/portfolio";
import { SEO } from "@/components/ui/SEO";

const STATUS_LABEL: Record<ProjectStatus, { label: string; color: string }> = {
  "client-project": {
    label: "Client project",
    color: "bg-champagne/10 border-champagne/30 text-champagne",
  },
  "internal-product": {
    label: "Internal product",
    color: "bg-white/10 border-white/20 text-slate-300",
  },
  "concept-demonstration": {
    label: "Concept demonstration",
    color: "bg-champagne/10 border-champagne/30 text-champagne",
  },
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
      <section className="container-section py-section">
        <div className="max-w-3xl mx-auto mb-16">
          <span className="eyebrow">Work</span>
          <h1 className="text-display font-heading font-bold mb-6 text-balance">
            Selected projects
          </h1>
          <p className="section-intro">
            Projects are presented transparently. Items marked "Concept
            demonstration" are capability explorations, not live client work.
            Client projects and internal products are added only when they can
            be shared publicly.
          </p>
        </div>

        {PORTFOLIO_CATEGORIES.map((category) => (
          <section
            key={category.id}
            className="mb-20"
            aria-labelledby={`portfolio-${category.id}`}
          >
            <h2
              id={`portfolio-${category.id}`}
              className="text-h1 font-heading font-bold mb-6"
            >
              {category.title}
            </h2>
            <p className="text-slate-400 text-small mb-10 max-w-xl">
              {category.description}
            </p>

            {category.projects.length === 0 ? (
              <div className="p-8 rounded-none border border-white/10 bg-white/5 text-center">
                <p className="text-slate-400 text-small">
                  No {category.title.toLowerCase()} available for public
                  showcase at this time.
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.projects.map((project) => {
                  const status = STATUS_LABEL[project.status];
                  return (
                    <article
                      key={project.id}
                      className="group p-6 bg-white/5 border border-white/10 rounded-none hover:border-champagne/40 transition-colors flex flex-col"
                    >
                      <div className="flex justify-between items-start mb-5">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-none border ${status.color} text-[10px] font-heading font-semibold tracking-widest`}
                        >
                          {STATUS_ICON[project.status]} {status.label}
                        </span>
                        <Link
                          to="/work"
                          className="text-slate-400 hover:text-ivory transition-colors"
                          aria-label={`View ${project.title}`}
                        >
                          View project
                        </Link>
                      </div>
                      <h3
                        className="text-h3 font-heading font-bold mb-3 group-hover:text-champagne transition-colors"
                      >
                        {project.title}
                      </h3>
                      <p className="text-slate-400 text-small mb-6 leading-relaxed flex-grow">
                        {project.description}
                      </p>
                      <ul className="mt-auto space-y-1.5">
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

        <div className="mt-20 border-t border-white/10 pt-12">
          <h2 className="text-h3 font-heading font-bold mb-8">
            Coming soon — verified client work
          </h2>
          <p className="text-slate-400 text-small mb-8 max-w-xl">
            The following projects are in discussion and will be showcased
            here once verified:
          </p>
          <ul className="space-y-2 text-slate-400 text-small max-w-xl">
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
