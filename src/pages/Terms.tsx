import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/ui/SEO";
import { SITE_CONFIG } from "@/config/site";

export const Terms = () => (
  <div className="min-h-screen flex flex-col bg-midnight text-ivory">
    <SEO
      title="Terms of Use — VAYRON Technologies"
      description="Terms of use for the VAYRON Technologies website and enquiry process."
      path="/terms"
    />
    <Navbar />
    <main className="flex-grow">
      <section className="container-section px-6">
        <div className="mx-auto text-center max-w-4xl mb-24">
          <span className="eyebrow">Terms</span>
          <h1 className="text-h1 font-heading font-bold mb-10 tracking-tight">
            Terms of Use
          </h1>
        </div>

        <div className="max-w-2xl mx-auto">
          <p className="text-amber-300 text-[12px] mb-16">
            <strong>Notice:</strong> These terms have not received independent
            legal review. They use placeholders where business details are
            missing and must be completed before public launch.
          </p>

          <h2 className="text-h3 font-heading font-bold mb-6 mt-16 tracking-tight text-ivory">
            1. Website use
          </h2>
          <p className="text-small text-slate-400 mb-12 leading-relaxed">
            This website is operated by VAYRON Technologies. By using this
            site you agree to these terms. If you do not agree, do not use the
            site.
          </p>

          <h2 className="text-h3 font-heading font-bold mb-6 mt-16 tracking-tight text-ivory">
            2. Intellectual property
          </h2>
          <p className="text-small text-slate-400 mb-12 leading-relaxed">
            All content on this site, including the VAYRON name, tagline,
            logo and visual identity, is owned by VAYRON Technologies or its
            licensors. You may not reproduce or distribute content without
            permission.
          </p>

          <h2 className="text-h3 font-heading font-bold mb-6 mt-16 tracking-tight text-ivory">
            3. Service enquiries
          </h2>
          <p className="text-small text-slate-400 mb-12 leading-relaxed">
            Submitting the contact form is an enquiry, not a binding
            agreement. Project scope, timeline and pricing are established
            through individual written proposals and agreements.
          </p>

          <h2 className="text-h3 font-heading font-bold mb-6 mt-16 tracking-tight text-ivory">
            4. Proposals and quotations
          </h2>
          <p className="text-small text-slate-400 mb-12 leading-relaxed">
            All proposals and quotations are estimates valid for the period
            stated in the document. Final pricing is confirmed in a written
            agreement signed by both parties.
          </p>

          <h2 className="text-h3 font-heading font-bold mb-6 mt-16 tracking-tight text-ivory">
            5. Payment and delivery
          </h2>
          <p className="text-small text-slate-400 mb-12 leading-relaxed">
            Payment terms, delivery schedules and acceptance criteria are
            governed by individual project agreements, not by these terms.
          </p>

          <h2 className="text-h3 font-heading font-bold mb-6 mt-16 tracking-tight text-ivory">
            6. Third-party links
          </h2>
          <p className="text-small text-slate-400 mb-12 leading-relaxed">
            This site may contain links to third-party websites. We are not
            responsible for the content or practices of those sites.
          </p>

          <h2 className="text-h3 font-heading font-bold mb-6 mt-16 tracking-tight text-ivory">
            7. Limitation of liability
          </h2>
          <p className="text-small text-slate-400 mb-12 leading-relaxed">
            To the extent permitted by law, VAYRON Technologies is not liable
            for indirect, incidental or consequential damages arising from use
            of this site or reliance on its content.
          </p>

          <h2 className="text-h3 font-heading font-bold mb-6 mt-16 tracking-tight text-ivory">
            8. Contact us
          </h2>
          <p className="text-small text-slate-400 mb-20 leading-relaxed">
            Email:{SITE_CONFIG.contact.email ? (
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="text-champagne hover:text-ivory transition-colors duration-300 underline underline-offset-4"
              >
                {" "}
                {SITE_CONFIG.contact.email}
              </a>
            ) : (
              <em className="text-slate-500">not configured</em>
            )}
          </p>

          <p className="text-slate-500 text-[11px] mt-24">
            VAYRON Technologies is a provisional working brand name. Trademark
            and domain clearance have not been completed.
          </p>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);
