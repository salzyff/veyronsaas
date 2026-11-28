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
        <div className="mx-auto text-center max-w-4xl mb-32">
          <span className="eyebrow">Work</span>
          <h1 className="text-h1 font-heading font-bold mb-10 text-balance tracking-tight">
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
          <section key={category.id} className="mb-36">
            <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-16">
              <div>
                <h2 className="text-h1 font-heading font-bold mb-6 tracking-tight">
                  {category.title}
                </h2>
                <p className="text-small text-slate-400 max-w-lg mb-0">
                  {category.description}
                </p>
              </div>
            </div>

            {category.projects.length === 0 ? (
              <div className="p-16 rounded-none border border-white/5 bg-[#0F1726]/30 text-center max-w-lg mx-auto">
                <p className="text-slate-400 text-small leading-relaxed">
                  No {category.title.toLowerCase()} available for public
                  showcase at this time.
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-14">
                {category.projects.map((project) => {
                  const status = STATUS_LABEL[project.status];
                  return (
                    <article
                      key={project.id}
                      className="group p-14 elegant-card hover:border-champagne/50 flex flex-col"
                    >
                      <div className="flex justify-between items-start mb-8">
                        <span
                          className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-none border ${STATUS_COLOR[project.status]} text-[10px] font-heading font-bold tracking-widest`}
                        >
                          {STATUS_ICON[project.status]} {status.label}
                        </span>
                        <Link
                          to="/work"
                          className="text-slate-400 hover:text-ivory transition-colors duration-300 text-[11px] font-heading font-bold tracking-widest"
                          aria-label={`View ${project.title}`}
                        >
                          View project →
                        </Link>
                      </div>
                      <h3 className="text-h3 font-heading font-bold mb-6 group-hover:text-champagne transition-colors duration-300 tracking-tight">
                        {project.title}
                      </h3>
                      <p className="text-small text-slate-400 mb-10 leading-relaxed flex-grow">
                        {project.description}
                      </p>
                      <ul className="mt-auto space-y-3">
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

        <div className="mt-40 border-t border-white/5 pt-24">
          <h2 className="text-h3 font-heading font-bold mb-10 tracking-tight">
            Coming soon — verified client work
          </h2>
          <p className="text-small text-slate-400 mb-14 max-w-lg">
            The following projects are in discussion and will be showcased here
            once verified:
          </p>
          <ul className="space-y-5 text-small text-slate-400 max-w-lg">
            {POTENTIAL_PROJECTS.map((p) => (
              <li key={p} className="flex items-center gap-4">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-500 shrink-0" />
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
