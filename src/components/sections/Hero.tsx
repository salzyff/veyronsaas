import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";

const ArrowIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="ml-1 shrink-0"
  >
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export const Hero = () => (
  <section className="relative bg-midnight overflow-hidden min-h-[90vh] flex items-center">
    <div className="container-section px-6 relative z-10">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-10 max-w-4xl">
          <motion.div
            initial={fadeIn.hidden}
            animate={fadeIn.visible}
            transition={{ delay: 0.1 }}
          >
            <span className="eyebrow">Digital Technology Partner</span>
          </motion.div>

          <motion.h1
            initial={fadeIn.hidden}
            animate={fadeIn.visible}
            transition={{ delay: 0.25 }}
            className="mb-8 text-balance tracking-tight"
          >
            Build a stronger digital future.
          </motion.h1>

          <motion.p
            initial={fadeIn.hidden}
            animate={fadeIn.visible}
            transition={{ delay: 0.4 }}
            className="text-body max-w-xl mb-10"
          >
            We help ambitious businesses transform ideas into powerful digital
            experiences, intelligent systems and technology solutions built for
            growth.
          </motion.p>

          <motion.div
            initial={fadeIn.hidden}
            animate={fadeIn.visible}
            transition={{ delay: 0.55 }}
            className="flex flex-col sm:flex-row gap-6 sm:items-start"
          >
            <Link to="/contact">
              <Button variant="primary" asChild={false} className="w-full sm:w-auto py-3">
                Start a Project <ArrowIcon />
              </Button>
            </Link>
            <Link to="/work">
              <Button variant="outline" asChild={false} className="w-full sm:w-auto py-3">
                Explore Our Work
              </Button>
            </Link>
          </motion.div>
        </div>

        <div className="hidden lg:block">
          <div className="relative h-[700px] w-full flex items-center justify-center">
            <motion.div
              initial={fadeIn.hidden}
              animate={fadeIn.visible}
              transition={{ delay: 0.7 }}
              className="relative z-10"
            >
              <div className="flex flex-col items-center gap-8 text-slate-500 text-[11px] font-heading font-bold tracking-widest uppercase border-t border-white/5 pt-12">
                <span className="w-px h-3 bg-champagne" />
                Built for what comes next.
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  </section>
);
