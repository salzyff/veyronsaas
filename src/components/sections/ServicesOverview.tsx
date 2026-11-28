import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SERVICE_OVERVIEW } from "@/data/services";

export const ServicesOverview = () => (
  <section className="bg-[#0F1726]">
    <div className="container-section px-6">
      <div className="mx-auto text-center max-w-4xl mb-24">
        <span className="eyebrow">What we do</span>
        <h2 className="text-h1 font-heading font-bold mb-8 text-balance tracking-tight">
          Four ways we strengthen your business
        </h2>
        <p className="section-intro text-slate-400 mb-0">
          From first digital presence to intelligent operations, we deliver
          technology that serves business outcomes.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        {SERVICE_OVERVIEW.map((service) => (
          <motion.div
            key={service.id}
            whileHover={{ y: -6 }}
            className="group p-12 elegant-card hover:border-champagne/40"
          >
            <Link to={`/services#${service.id}`}>
              <h3 className="text-h3 font-heading font-bold mb-6 group-hover:text-champagne transition-colors duration-300 tracking-tight">
                {service.title}
              </h3>
              <p className="text-small text-slate-500 leading-relaxed mb-10">
                {service.tagline}
              </p>
              <div className="flex items-center gap-1.5 text-champagne text-[10px] font-heading font-bold tracking-widest uppercase opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                <ArrowRight size={14} /> View service
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
