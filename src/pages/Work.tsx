import { Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  PORTFOLIO_CATEGORIES,
  POTENTIAL_PROJECTS,
  type ProjectStatus,
} from "@/data/portfolio";
import { SEO } from "@/components/ui/SEO";
import { PageIntro } from "@/components/ui/PageIntro";
import { Reveal } from "@/components/ui/Reveal";

const STATUS_LABEL: Record<ProjectStatus, string> = {
  "client-project": "Client project",
  "internal-product": "Internal product",
  "concept-demonstration": "Concept demonstration",
};

const STATUS_STYLE: Record<ProjectStatus, string> = {
  "client-project": "border-champagne/50 text-midnight/60",
  "internal-product": "border-midnight/20 text-midnight/55",
  "concept-demonstration": "border-champagne/50 text-midnight/60",
};

const STATUS_MARK: Record<ProjectStatus, string> = {
  "client-project": "✓",
  "internal-product": "●",
  "concept-demonstration": "◇",
};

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

export const Work = () => (
  <div className="min-h-screen bg-ivory text-midnight">
    <SEO
      title="Work — VAYRON Technologies"
      description="Selected projects from VAYRON Technologies. Concept demonstrations are labelled honestly; verified client work is added as engagements are confirmed."
      path="/work"
    />
    <Navbar />
    <main>
      <PageIntro
        eyebrow="Work"
        title="Selected projects."
        description="Projects are presented transparently. Items marked “Concept demonstration” are capability explorations, not live client work. Client projects and internal products are added only when they can be shared publicly."
      />

      <div className="container-section pb-28">
        {PORTFOLIO_CATEGORIES.map((category) => (
          <section key={category.id} className="mb-20 last:mb-0">
            <Reveal className="mb-10">
              <h2 className="font-heading text-h2 font-bold tracking-tight">
                {category.title}
              </h2>
              <p className="mt-3 max-w-xl text-small text-midnight/60">
                {category.description}
              </p>
            </Reveal>

            {category.projects.length === 0 ? (
              <div className="border border-midnight/12 px-8 py-14 text-center">
                <p className="mx-auto max-w-sm text-small text-midnight/55">
                  No {category.title.toLowerCase()} available for public
                  showcase at this time.
                </p>
              </div>
            ) : (
              <ul className="border-t border-midnight/12">
                {category.projects.map((project, i) => (
                  <li key={project.id} className="border-b border-midnight/12">
                    <Reveal delay={i * 0.05}>
                      <article className="group grid gap-5 py-10 transition-colors duration-300 hover:bg-midnight/[0.03] md:grid-cols-12 md:gap-8">
                        <span className="font-heading text-[11px] font-bold tracking-[0.2em] text-midnight/35 md:col-span-1">
                          0{i + 1}
                        </span>

                        <div className="md:col-span-4">
                          <h3 className="font-heading text-h3 font-bold tracking-tight">
                            {project.title}
                          </h3>
                          <span
                            className={`mt-4 inline-flex items-center gap-2 border px-3 py-1 font-heading text-[9px] font-bold uppercase tracking-[0.18em] ${STATUS_STYLE[project.status]}`}
                          >
                            <span aria-hidden="true">
                              {STATUS_MARK[project.status]}
                            </span>
                            {STATUS_LABEL[project.status]}
                          </span>
                        </div>

                        <p className="text-small text-midnight/60 md:col-span-5">
                          {project.description}
                        </p>

                        <div className="md:col-span-2 md:pt-1">
                          <ul className="space-y-2">
                            {project.services.map((s) => (
                              <li
                                key={s}
                                className="flex items-center gap-2 text-[11px] font-heading font-semibold uppercase tracking-[0.12em] text-midnight/45"
                              >
                                <span
                                  aria-hidden="true"
                                  className="h-3 w-px bg-champagne"
                                />
                                {s}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </article>
                    </Reveal>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {/* Forthcoming, verified work — stated plainly, not implied */}
        <section className="border-t border-midnight/12 pt-14">
          <h2 className="font-heading text-h2 font-bold tracking-tight">
            Coming soon — verified client work
          </h2>
          <p className="mt-4 max-w-xl text-body text-midnight/65">
            The following engagements are in discussion and will be shown here
            once they can be shared publicly.
          </p>
          <ul className="mt-8 max-w-xl">
            {POTENTIAL_PROJECTS.map((p) => (
              <li
                key={p}
                className="flex items-center gap-4 border-b border-midnight/12 py-4 text-small text-midnight/60"
              >
                <span
                  aria-hidden="true"
                  className="h-1 w-1 shrink-0 bg-champagne"
                />
                {p}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
    <Footer />
  </div>
);