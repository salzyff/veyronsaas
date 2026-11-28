import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export const Hero = () => (
  <section className="relative bg-midnight overflow-hidden">
    <div className="container-section relative z-10">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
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
            className="text-balance mb-6"
          >
            Build a stronger digital future.
          </motion.h1>

          <motion.p
            initial={fadeIn.hidden}
            animate={fadeIn.visible}
            transition={{ delay: 0.4 }}
            className="section-intro"
          >
            We help ambitious businesses transform ideas into powerful digital
            experiences, intelligent systems and technology solutions built for
            growth.
          </motion.p>

          <motion.div
            initial={fadeIn.hidden}
            animate={fadeIn.visible}
            transition={{ delay: 0.55 }}
            className="flex flex-col sm:flex-row gap-4 sm:items-start"
          >
            <Link to="/contact">
              <Button variant="primary" className="w-full sm:w-auto" asChild={false}>
                Start a Project <ArrowRight size={18} className="ml-1" />
              </Button>
            </Link>
            <Link to="/work">
              <Button variant="outline" className="w-full sm:w-auto" asChild={false}>
                Explore Our Work
              </Button>
            </Link>
          </motion.div>
        </div>

        <div className="hidden lg:block self-end">
          <div className="relative h-[520px] w-full flex items-end justify-center">
            <motion.div
              initial={fadeIn.hidden}
              animate={fadeIn.visible}
              transition={{ delay: 0.7 }}
              className="relative z-10"
            >
              <div className="flex items-center gap-4 text-slate-400 text-xs font-medium tracking-wide uppercase border-t border-white/5 pt-4">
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
