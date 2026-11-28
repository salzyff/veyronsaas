import { Link } from "react-router-dom";

const ArrowIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="shrink-0"
  >
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

export const CTA = () => (
  <section className="bg-midnight">
    <div className="container-section px-6">
      <div className="max-w-3xl mx-auto text-center py-28">
        <span className="eyebrow">Ready to begin?</span>
        <h2 className="text-h1 font-heading font-bold mb-10 text-balance tracking-tight">
          Start your next project with VAYRON
        </h2>
        <p className="text-small text-slate-400 mb-14 max-w-lg mx-auto leading-relaxed">
          Tell us about your project and we will respond with a clear proposal,
          timeline and investment range.
        </p>
        <Link to="/contact">
          <span className="inline-flex items-center gap-2 text-champagne text-[11px] font-heading font-bold tracking-widest hover:text-ivory transition-colors duration-300">
            Start a Project <ArrowIcon />
          </span>
        </Link>
      </div>
    </div>
  </section>
);
