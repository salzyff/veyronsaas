import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SERVICE_OVERVIEW } from "@/data/services";

export const ServicesOverview = () => (
  <section className="bg-ivory text-midnight">
    <div className="container-section">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="eyebrow text-midnight">What we do</span>
        <h2 className="text-h2 font-heading font-bold mb-4 text-balance">
          Four ways we strengthen your business
        </h2>
        <p className="section-intro text-midnight/80">
          From first digital presence to intelligent operations, we deliver
          technology that serves business outcomes.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SERVICE_OVERVIEW.map((service) => (
          <motion.div
            key={service.id}
            whileHover={{ y: -6 }}
            className="group relative p-8 bg-white border border-white/20 rounded-none hover:border-champagne/50 transition-colors"
          >
            <Link to={`/services#${service.id}`}>
              <h3 className="text-h3 font-heading font-bold mb-2 group-hover:text-champagne transition-colors">
                {service.title}
              </h3>
              <p className="text-small text-slate-600 leading-relaxed">
                {service.tagline}
              </p>
              <div className="mt-6 flex items-center gap-1 text-champagne text-[10px] font-heading font-semibold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowRight size={14} /> View service
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
