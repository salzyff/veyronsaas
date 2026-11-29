import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { SERVICE_OVERVIEW } from "@/data/services";
import { SITE_CONFIG } from "@/config/site";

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

export const Hero = () => {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="bg-ivory">
      <div className="container-section">
        <div className="grid items-center gap-16 pb-24 pt-36 md:pt-44 lg:min-h-[92vh] lg:grid-cols-12 lg:gap-14 lg:pb-28">
          {/* ── Left: the argument ─────────────────────────────── */}
          <div className="lg:col-span-7">
            <motion.div {...rise(0.05)}>
              <span className="label">
                <span className="label-tick" />
                Digital Technology Partner
              </span>
            </motion.div>

            <motion.h1
              {...rise(0.15)}
              className="mt-8 text-display font-extrabold text-balance"
            >
              Technology your business can build on.
            </motion.h1>

            <motion.p
              {...rise(0.28)}
              className="mt-8 max-w-xl text-body text-midnight/70"
            >
              VAYRON Technologies designs and builds websites, commerce
              platforms, custom software and intelligent systems for ambitious
              organisations — delivered with clarity, rigour and restraint.
            </motion.p>

            <motion.div {...rise(0.4)} className="mt-10 flex flex-wrap gap-4">
              <Link to="/contact">
                <Button variant="solid" className="px-7 py-3.5">
                  Start a project
                  <ArrowGlyph className="ml-1" />
                </Button>
              </Link>
              <Link to="/work">
                <Button variant="outline" className="px-7 py-3.5">
                  Explore our work
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* ── Right: the composed supporting visual ─────────── */}
          <motion.div {...rise(0.5)} className="lg:col-span-5">
            <div className="border border-midnight/12 bg-midnight/[0.02] p-8 md:p-10">
              <div className="mb-8 flex items-center justify-between">
                <span className="label">
                  <span className="label-tick" />
                  Capabilities
                </span>
                <span className="font-heading text-[10px] font-bold uppercase tracking-[0.22em] text-midnight/35">
                  Index
                </span>
              </div>

              <ul className="border-t border-midnight/12">
                {SERVICE_OVERVIEW.map((service, i) => (
                  <li key={service.id} className="border-b border-midnight/12">
                    <Link
                      to={`/services#${service.id}`}
                      className="group flex items-center gap-5 py-5"
                    >
                      <span className="font-heading text-[10px] font-bold tracking-[0.18em] text-midnight/35">
                        0{i + 1}
                      </span>
                      <span className="ulink font-heading text-[15px] font-semibold tracking-tight">
                        {service.title}
                      </span>
                      <ArrowGlyph className="ml-auto shrink-0 text-midnight/30 transition-all duration-300 group-hover:translate-x-1 group-hover:text-champagne" />
                    </Link>
                  </li>
                ))}
              </ul>

              <p className="mt-8 text-small text-midnight/55">
                Four disciplines, one standard of execution — and a single
                point of accountability.
              </p>
            </div>
          </motion.div>
        </div>

        {/* ── Markets strip ────────────────────────────────────── */}
        <motion.div
          {...rise(0.6)}
          className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-midnight/12 py-6"
        >
          <span className="font-heading text-[10px] font-bold uppercase tracking-[0.22em] text-midnight/40">
            Markets
          </span>
          {[...SITE_CONFIG.contact.markets, "International"].map((m) => (
            <span
              key={m}
              className="font-heading text-[11px] font-semibold uppercase tracking-[0.16em] text-midnight/55"
            >
              {m}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};