import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import { Logo, Wordmark } from "@/components/ui/Logo";
import { FOOTER_LINKS } from "@/data/nav";
import { SITE_CONFIG } from "@/config/site";

export const Footer = () => (
  <footer className="border-t border-white/5 bg-midnight">
    <div className="container-section px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-3 mb-6">
            <Logo className="w-6 h-5 md:w-7 md:h-6" />
            <Wordmark className="text-xs md:text-sm" />
          </div>
          <p className="text-slate-400 text-[13px] leading-relaxed max-w-xs">
            VAYRON Technologies is a technology partner helping businesses
            improve their digital presence and operations through websites,
            e-commerce systems, custom software, business automation and
            ongoing technical support.
          </p>
        </div>

        <div>
          <h3 className="text-h3 font-heading font-bold mb-6 text-ivory">Services</h3>
          <ul className="space-y-3 text-slate-400 text-[13px]">
            <li>
              <Link
                to="/services#digital-experiences"
                className="hover:text-ivory transition-colors"
              >
                Digital Experiences
              </Link>
            </li>
            <li>
              <Link
                to="/services#e-commerce"
                className="hover:text-ivory transition-colors"
              >
                E-commerce Solutions
              </Link>
            </li>
            <li>
              <Link
                to="/services#intelligent-systems"
                className="hover:text-ivory transition-colors"
              >
                Intelligent Business Systems
              </Link>
            </li>
            <li>
              <Link
                to="/services#technology-support"
                className="hover:text-ivory transition-colors"
              >
                Technology Support
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-h3 font-heading font-bold mb-6 text-ivory">Company</h3>
          <ul className="space-y-3 text-slate-400 text-[13px]">
            <li>
              <Link to="/about" className="hover:text-ivory transition-colors">
                About
              </Link>
            </li>
            <li>
              <Link to="/work" className="hover:text-ivory transition-colors">
                Work
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-ivory transition-colors">
                Contact
              </Link>
            </li>
            {FOOTER_LINKS.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.href}
                  className="hover:text-ivory transition-colors"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-h3 font-heading font-bold mb-6 text-ivory">Get in touch</h3>
          <ul className="space-y-4 text-slate-400 text-[13px]">
            <li className="flex items-start gap-3">
              <p className="leading-none">
                Serving {SITE_CONFIG.contact.markets.join(", ")} and international markets
              </p>
            </li>
            {SITE_CONFIG.contact.email && (
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-slate-600 mt-0.5" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="text-champagne hover:text-ivory transition-colors underline underline-offset-4"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="mt-16 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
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
