import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "@/components/ui/Reveal";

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

export const CTA = () => (
  <section className="bg-midnight text-ivory">
    <div className="container-section py-section">
      <Reveal className="mx-auto max-w-4xl text-center">
        <span className="label label-on-dark justify-center">
          <span className="label-tick" />
          Ready to begin
        </span>
        <h2 className="mt-8 text-display font-extrabold text-balance">
          Let's build what comes next.
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-body text-ivory/60">
          Tell us what you are trying to achieve. We will respond with a clear
          proposal, a realistic timeline and an investment range — before
          anything is built.
        </p>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Link to="/contact">
            <span className="inline-flex items-center gap-2 bg-champagne px-7 py-3.5 font-heading text-[13px] font-semibold tracking-tight text-midnight transition-colors duration-300 hover:bg-[#C6AB74]">
              Start a project
              <ArrowGlyph />
            </span>
          </Link>
          <Link to="/services">
            <span className="inline-flex items-center gap-2 border border-ivory/25 px-7 py-3.5 font-heading text-[13px] font-semibold tracking-tight text-ivory transition-all duration-300 hover:border-ivory hover:bg-ivory hover:text-midnight">
              Review the services
            </span>
          </Link>
        </div>
      </Reveal>
    </div>
  </section>
);