import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export const CTA = () => (
  <section className="bg-midnight">
    <div className="container-section px-6">
      <div className="max-w-3xl mx-auto text-center py-24">
        <span className="eyebrow">Ready to begin?</span>
        <h2 className="text-h1 font-heading font-bold mb-8 text-balance tracking-tight">
          Start your next project with VAYRON
        </h2>
        <p className="text-slate-400 text-small mb-12 max-w-lg mx-auto leading-relaxed">
          Tell us about your project and we will respond with a clear proposal,
          timeline and investment range.
        </p>
        <Link to="/contact">
          <span className="inline-flex items-center gap-2 text-champagne text-[11px] font-heading font-semibold tracking-widest hover:text-ivory transition-colors">
            Start a Project <ArrowRight size={16} className="shrink-0" />
          </span>
        </Link>
      </div>
    </div>
  </section>
);
