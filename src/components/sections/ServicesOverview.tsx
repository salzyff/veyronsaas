import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SERVICE_OVERVIEW } from "@/data/services";

export const ServicesOverview = () => (
  <section className="bg-ivory text-midnight">
    <div className="container-section px-6">
      <div className="mx-auto text-center max-w-4xl mb-20">
        <span className="eyebrow text-midnight">What we do</span>
        <h2 className="text-h1 font-heading font-bold mb-6 text-balance tracking-tight">
          Four ways we strengthen your business
        </h2>
        <p className="section-intro text-midnight/80">
          From first digital presence to intelligent operations, we deliver
          technology that serves business outcomes.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {SERVICE_OVERVIEW.map((service) => (
          <motion.div
            key={service.id}
            whileHover={{ y: -4 }}
            className="group relative p-10 border border-white/10 bg-white/5 rounded-none hover:border-champagne/40 transition-colors"
          >
            <Link to={`/services#${service.id}`}>
              <h3 className="text-h3 font-heading font-bold mb-3 group-hover:text-champagne transition-colors">
                {service.title}
              </h3>
              <p className="text-small text-slate-600 leading-relaxed mb-8">
                {service.tagline}
              </p>
              <div className="flex items-center gap-1 text-champagne text-[10px] font-heading font-semibold tracking-widest uppercase opacity-60 group-hover:opacity-100 transition-opacity">
                <ArrowRight size={14} /> View service
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
