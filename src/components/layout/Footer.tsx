import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import { Logo, Wordmark } from "@/components/ui/Logo";
import { FOOTER_LINKS } from "@/data/nav";
import { SITE_CONFIG } from "@/config/site";

const SERVICE_ANCHORS = [
  { label: "Digital Experiences", href: "/services#digital-experiences" },
  { label: "E-commerce Solutions", href: "/services#e-commerce" },
  {
    label: "Intelligent Business Systems",
    href: "/services#intelligent-systems",
  },
  { label: "Technology Support", href: "/services#technology-support" },
];

export const Footer = () => (
  <footer className="bg-midnight text-ivory">
    <div className="container-section">
      <div className="py-24 md:py-28">
        {/* Brand headline */}
        <div className="mb-20">
          <div className="mb-10 flex items-center gap-3 text-ivory">
            <Logo className="h-6 w-7" />
            <Wordmark className="text-[13px] text-ivory" />
          </div>
          <p className="max-w-md text-body text-ivory/60">
            A technology partner for businesses that need their digital
            foundations to be right — websites, commerce, custom software and
            intelligent systems, delivered with clarity.
          </p>
        </div>

        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <h3 className="label label-on-dark mb-6">
              <span className="label-tick" />
              Services
            </h3>
            <ul className="space-y-4">
              {SERVICE_ANCHORS.map((s) => (
                <li key={s.href}>
                  <Link
                    to={s.href}
                    className="ulink text-small text-ivory/70 hover:text-ivory"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="label label-on-dark mb-6">
              <span className="label-tick" />
              Company
            </h3>
            <ul className="space-y-4">
              {[
                { label: "About", href: "/about" },
                { label: "Work", href: "/work" },
                { label: "Contact", href: "/contact" },
                ...FOOTER_LINKS.map((l) => ({ label: l.name, href: l.href })),
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    to={l.href}
                    className="ulink text-small text-ivory/70 hover:text-ivory"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="label label-on-dark mb-6">
              <span className="label-tick" />
              Get in touch
            </h3>
            <p className="mb-6 text-small text-ivory/60">
              Serving {SITE_CONFIG.contact.markets.join(", ")} and
              international markets.
            </p>
            {SITE_CONFIG.contact.email && (
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="inline-flex items-center gap-3 text-small text-ivory transition-colors duration-300 hover:text-champagne"
              >
                <Mail size={15} className="text-champagne" />
                {SITE_CONFIG.contact.email}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Oversized wordmark — the closing brand gesture */}
      <div
        aria-hidden="true"
        className="select-none pt-10 pb-6 font-heading text-[clamp(3.5rem,13vw,11rem)] font-extrabold leading-none tracking-[-0.04em] text-ivory/[0.07]"
      >
        VAYRON
      </div>

      <div className="rule-on-dark" />
      <div className="flex flex-col items-center justify-between gap-4 py-8 text-[11px] text-ivory/45 md:flex-row">
        <p>
          © {new Date().getFullYear()} VAYRON Technologies. All rights
          reserved.
        </p>
        <p>
          No client results, testimonials or statistics shown on this site are
          fabricated. Demonstrations are labelled as such.
        </p>
      </div>
    </div>
  </footer>
);