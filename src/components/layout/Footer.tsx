import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import { Logo, Wordmark } from "@/components/ui/Logo";
import { FOOTER_LINKS } from "@/data/nav";
import { SITE_CONFIG } from "@/config/site";

export const Footer = () => (
  <footer className="border-t border-white/5 bg-midnight">
    <div className="container-section px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-3 mb-8">
            <Logo className="w-6 h-5 md:w-7 md:h-6" />
            <Wordmark className="text-xs md:text-sm tracking-[-0.01em]" />
          </div>
          <p className="text-slate-400 text-[13px] leading-relaxed max-w-xs">
            VAYRON Technologies is a technology partner helping businesses
            improve their digital presence and operations through websites,
            e-commerce systems, custom software, business automation and
            ongoing technical support.
          </p>
        </div>

        <div>
          <h3 className="text-h3 font-heading font-bold mb-8 text-ivory tracking-tight">
            Services
          </h3>
          <ul className="space-y-5 text-slate-400 text-[13px]">
            <li>
              <Link
                to="/services#digital-experiences"
                className="link-text"
              >
                Digital Experiences
              </Link>
            </li>
            <li>
              <Link
                to="/services#e-commerce"
                className="link-text"
              >
                E-commerce Solutions
              </Link>
            </li>
            <li>
              <Link
                to="/services#intelligent-systems"
                className="link-text"
              >
                Intelligent Business Systems
              </Link>
            </li>
            <li>
              <Link
                to="/services#technology-support"
                className="link-text"
              >
                Technology Support
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-h3 font-heading font-bold mb-8 text-ivory tracking-tight">
            Company
          </h3>
          <ul className="space-y-5 text-slate-400 text-[13px]">
            <li>
              <Link to="/about" className="link-text">
                About
              </Link>
            </li>
            <li>
              <Link to="/work" className="link-text">
                Work
              </Link>
            </li>
            <li>
              <Link to="/contact" className="link-text">
                Contact
              </Link>
            </li>
            {FOOTER_LINKS.map((link) => (
              <li key={link.name}>
                <Link to={link.href} className="link-text">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-h3 font-heading font-bold mb-8 text-ivory tracking-tight">
            Get in touch
          </h3>
          <ul className="space-y-6 text-slate-400 text-[13px]">
            <li className="flex items-start gap-4">
              <p className="leading-none">
                Serving {SITE_CONFIG.contact.markets.join(", ")} and international markets
              </p>
            </li>
            {SITE_CONFIG.contact.email && (
              <li className="flex items-start gap-4">
                <Mail size={16} className="text-slate-600 mt-0.5 shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="text-champagne hover:text-ivory transition-colors duration-300 underline underline-offset-4"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="mt-24 pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-slate-500 text-[11px]">
          © {new Date().getFullYear()} VAYRON Technologies. All rights reserved.
        </p>
        <p className="text-slate-500 text-[11px]">
          No client results, testimonials or statistics shown on this site are fabricated.
          Demonstrations are labelled as such.
        </p>
      </div>
    </div>
  </footer>
);
