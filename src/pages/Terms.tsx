import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/ui/SEO";
import { SITE_CONFIG } from "@/config/site";

const SECTIONS: Array<{ heading: string; body: React.ReactNode }> = [
  {
    heading: "1. Website use",
    body: (
      <p>
        This website is operated by VAYRON Technologies. By using this site you
        agree to these terms. If you do not agree, do not use the site.
      </p>
    ),
  },
  {
    heading: "2. Intellectual property",
    body: (
      <p>
        All content on this site, including the VAYRON name, tagline, logo and
        visual identity, is owned by VAYRON Technologies or its licensors. You
        may not reproduce or distribute content without permission.
      </p>
    ),
  },
  {
    heading: "3. Service enquiries",
    body: (
      <p>
        Submitting the contact form is an enquiry, not a binding agreement.
        Project scope, timeline and pricing are established through individual
        written proposals and agreements.
      </p>
    ),
  },
  {
    heading: "4. Proposals and quotations",
    body: (
      <p>
        All proposals and quotations are estimates valid for the period stated
        in the document. Final pricing is confirmed in a written agreement
        signed by both parties.
      </p>
    ),
  },
  {
    heading: "5. Payment and delivery",
    body: (
      <p>
        Payment terms, delivery schedules and acceptance criteria are governed
        by individual project agreements, not by these terms.
      </p>
    ),
  },
  {
    heading: "6. Third-party links",
    body: (
      <p>
        This site may contain links to third-party websites. We are not
        responsible for the content or practices of those sites.
      </p>
    ),
  },
  {
    heading: "7. Limitation of liability",
    body: (
      <p>
        To the extent permitted by law, VAYRON Technologies is not liable for
        indirect, incidental or consequential damages arising from use of this
        site or reliance on its content.
      </p>
    ),
  },
  {
    heading: "8. Contact us",
    body: (
      <p>
        Email:{" "}
        {SITE_CONFIG.contact.email ? (
          <a
            href={`mailto:${SITE_CONFIG.contact.email}`}
            className="ulink text-midnight"
          >
            {SITE_CONFIG.contact.email}
          </a>
        ) : (
          <em className="text-midnight/45">not configured</em>
        )}
      </p>
    ),
  },
];

export const Terms = () => (
  <div className="min-h-screen bg-ivory text-midnight">
    <SEO
      title="Terms of Use — VAYRON Technologies"
      description="Terms of use for the VAYRON Technologies website and enquiry process."
      path="/terms"
    />
    <Navbar />
    <main>
      <section className="container-section pb-28 pt-36 md:pt-44">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-3">
            <div className="lg:sticky lg:top-32">
              <span className="label">
                <span className="label-tick" />
                Legal
              </span>
              <h1 className="mt-8 font-heading text-h1 font-extrabold tracking-tight">
                Terms of Use
              </h1>
              <p className="mt-6 text-small text-midnight/50">
                These terms govern use of the website and the enquiry process.
              </p>
            </div>
          </div>

          <div className="lg:col-span-9">
            <p className="mb-14 border border-[#C08A2D]/40 bg-[#C08A2D]/8 p-6 text-small text-[#8A5E12]">
              <strong className="font-semibold">Notice:</strong> These terms
              have not received independent legal review. They use placeholders
              where business details are missing and must be completed before
              public launch.
            </p>

            <ul className="border-t border-midnight/12">
              {SECTIONS.map((section) => (
                <li
                  key={section.heading}
                  className="border-b border-midnight/12 py-10"
                >
                  <h2 className="font-heading text-h3 font-bold tracking-tight">
                    {section.heading}
                  </h2>
                  <div className="mt-4 max-w-2xl text-small text-midnight/65">
                    {section.body}
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-16 text-[11px] text-midnight/45">
              VAYRON Technologies is a provisional working brand name.
              Trademark and domain clearance have not been completed.
            </p>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);