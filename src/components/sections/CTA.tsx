import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export const CTA = () => (
  <section className="relative bg-midnight overflow-hidden">
    <div className="absolute inset-0 z-0">
      <div className="absolute top-0 left-0 w-full h-full bg-champagne/5 rotate-180 skew-y-[-6deg] origin-[-50%_-50%]" />
    </div>

    <div className="container-section relative z-10">
      <div className="max-w-3xl mx-auto text-center py-20">
        <span className="eyebrow">Ready to begin?</span>
        <h2 className="text-h2 font-heading font-bold mb-6 text-balance">
          Start your next project with VAYRON
        </h2>
        <p className="text-slate-400 text-small mb-10 max-w-lg mx-auto">
          Tell us about your project and we will respond with a clear proposal,
          timeline and investment range.
        </p>
        <Link to="/contact">
          <span className="inline-flex items-center gap-2 text-champagne text-xs font-heading font-semibold tracking-widest uppercase">
            Start a Project <ArrowRight size={16} className="shrink-0" />
          </span>
        </Link>
      </div>
    </div>
  </section>
);
