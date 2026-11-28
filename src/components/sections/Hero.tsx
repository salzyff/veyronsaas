import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export const Hero = () => (
  <section className="relative bg-midnight overflow-hidden min-h-[85vh] flex items-center">
    <div className="container-section px-6 relative z-10">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 max-w-5xl">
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
            className="mb-6 text-balance tracking-tight"
          >
            Build a stronger digital future.
          </motion.h1>

          <motion.p
            initial={fadeIn.hidden}
            animate={fadeIn.visible}
            transition={{ delay: 0.4 }}
            className="section-intro max-w-lg mb-8"
          >
            We help ambitious businesses transform ideas into powerful digital
            experiences, intelligent systems and technology solutions built for
            growth.
          </motion.p>

          <motion.div
            initial={fadeIn.hidden}
            animate={fadeIn.visible}
            transition={{ delay: 0.55 }}
            className="flex flex-col sm:flex-row gap-5 sm:items-start"
          >
            <Link to="/contact">
              <Button variant="primary" asChild={false} className="w-full sm:w-auto py-3">
                Start a Project <ArrowRight size={18} className="ml-1" />
              </Button>
            </Link>
            <Link to="/work">
              <Button variant="outline" asChild={false} className="w-full sm:w-auto py-3">
                Explore Our Work
              </Button>
            </Link>
          </motion.div>
        </div>

        <div className="hidden lg:block self-end">
          <div className="relative h-[640px] w-full flex items-end justify-center">
            <motion.div
              initial={fadeIn.hidden}
              animate={fadeIn.visible}
              transition={{ delay: 0.7 }}
              className="relative z-10"
            >
              <div className="flex items-center gap-4 text-slate-500 text-[11px] font-heading font-semibold tracking-widest uppercase border-t border-white/5 pt-8">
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
