import { Link } from "react-router-dom";
import { Mail, Globe } from "lucide-react";
import { Logo, Wordmark } from "@/components/ui/Logo";
import { FOOTER_LINKS } from "@/data/nav";
import { SITE_CONFIG } from "@/config/site";

export const Footer = () => (
  <footer className="border-t border-white/5 bg-midnight">
    <div className="container-section">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-3 mb-6">
            <Logo className="w-6 h-5 md:w-7 md:h-6" />
            <Wordmark className="text-xs md:text-sm" />
          </div>
          <p className="text-slate-400 text-small leading-relaxed max-w-xs">
            VAYRON Technologies is a technology partner helping businesses
            improve their digital presence and operations through websites,
            e-commerce systems, custom software, business automation and
            ongoing technical support.
          </p>
        </div>

        <div>
          <h3 className="text-h3 font-heading font-bold mb-6">Services</h3>
          <ul className="space-y-3 text-slate-400 text-small">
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
          <h3 className="text-h3 font-heading font-bold mb-6">Company</h3>
          <ul className="space-y-3 text-slate-400 text-small">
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
          <h3 className="text-h3 font-heading font-bold mb-6">Get in touch</h3>
          <ul className="space-y-4 text-slate-400 text-small">
            <li className="flex items-start gap-3">
              <Globe size={16} className="text-slate-600 mt-0.5" />
              <p className="leading-none">
                Serving {SITE_CONFIG.contact.markets.join(", ")} and
                international markets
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
            {SITE_CONFIG.social.some((s) => s.url) && (
              <li className="flex gap-3">
                {SITE_CONFIG.social.map((s) => {
                  if (!s.url) return null;
                  return (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-ivory transition-colors"
                      aria-label={s.label}
                    >
                      {s.icon === "github" ? (
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C-4.422 18.27-3.933 17.7-3.933 17.7c-1.105-.756.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.762-1.604-2.665-.305-5.467-1.332-7.485-1.733-.2-.356-1.132-.64-2.19-.64-1.10-.072-2.19-.356-2.19-.64 0-.284.005-.667.023-.726.03-.237.113-.434.253-.82-.028-.143-.05-.57.07-1.047 0 0 .625-.193 2.054.762.597-.16 1.216-.242 1.842-.246.625.004 1.245.086 1.843.246 1.43-.955 2.05-.762 2.05-.762.273.475.22.804.252 1.047.023.355.05.678.07 1.047 0 .284-.015.55-.015.667 0 .284.222.434.762 1.604 1.19.397 2.584.597 3.495.998 0 0 1.458-.481 2.12-.644.245.203.547.394.762.64.656.416 1.33.936 1.33 1.604 0 1.105-.015 2.132-.015 2.132 0 .318.22.464.82.577C20.565 21.795 24 17.298 24 12.298c0-6.627-5.373-12-12-12" />
                        </svg>
                      ) : s.icon === "linkedin" ? (
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268H19v-5.691c0-3.314-1.357-4.768-3.962-4.768-2.612 0-3.53 1.527-3.53 3.028v1.363H13v-1.363c0-1.142.032-2.076-.99-2.076-.99 0-1.023.686-1.023 1.479v1.363H9v-9h3.004v1.363c0 .551.095 1.052.544 1.052.448 0 .653-.485.653-1.02v-.367c0-.634.225-1.253.897-1.253.987 0 1.477.622 1.477 1.253v2.666H19v5.691z" />
                        </svg>
                      ) : null}
                    </a>
                  );
                })}
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-500 text-xs">
          © {new Date().getFullYear()} VAYRON Technologies. All rights
          reserved.
        </p>
        <p className="text-slate-500 text-xs">
          No client results, testimonials or statistics shown on this site are
          fabricated. Demonstrations are labelled as such.
        </p>
      </div>
    </div>
  </footer>
);
