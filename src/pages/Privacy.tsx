import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/ui/SEO";
import { SITE_CONFIG } from "@/config/site";

const SECTIONS: Array<{ heading: string; body: React.ReactNode }> = [
  {
    heading: "1. Information we collect",
    body: (
      <>
        <p>
          When you submit the contact form, we collect your full name, your
          email address, your company or organisation (optional), your country,
          the service you are interested in, your budget range, your preferred
          contact method, your project description and your privacy consent.
        </p>
        <p className="mt-4">
          We collect only what is needed to understand and respond to your
          enquiry.
        </p>
      </>
    ),
  },
  {
    heading: "2. How we use your information",
    body: (
      <p>
        We use your information to respond to your enquiry, discuss your
        project and provide proposals. We do not share your details with any
        third party except as needed to deliver our services or as required by
        law.
      </p>
    ),
  },
  {
    heading: "3. Third-party services",
    body: (
      <p>
        Form submissions may be processed by a third-party form service if
        VITE_CONTACT_FORM_ENDPOINT is configured. The endpoint and any
        associated credentials are configured server-side and are not exposed
        in frontend code.
      </p>
    ),
  },
  {
    heading: "4. Data retention",
    body: (
      <p>
        Enquiry data is retained only as long as necessary to respond to your
        request and for ordinary business record-keeping. You may request
        deletion at any time.
      </p>
    ),
  },
  {
    heading: "5. Your rights",
    body: (
      <p>
        You may request access to, correction of or deletion of your personal
        information by contacting us using the details below.
      </p>
    ),
  },
  {
    heading: "6. Contact us about privacy",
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

export const Privacy = () => (
  <div className="min-h-screen bg-ivory text-midnight">
    <SEO
      title="Privacy Policy — VAYRON Technologies"
      description="How VAYRON Technologies collects, uses and protects information you submit through the contact form."
      path="/privacy"
    />
    <Navbar />
    <main>
      <section className="container-section pb-28 pt-36 md:pt-44">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Sticky side label */}
          <div className="lg:col-span-3">
            <div className="lg:sticky lg:top-32">
              <span className="label">
                <span className="label-tick" />
                Legal
              </span>
              <h1 className="mt-8 font-heading text-h1 font-extrabold tracking-tight">
                Privacy Policy
              </h1>
              <p className="mt-6 text-small text-midnight/50">
                Last updated for the current site build. A review date will be
                recorded once completed.
              </p>
            </div>
          </div>

          {/* Document */}
          <div className="lg:col-span-9">
            <p className="mb-14 border border-[#C08A2D]/40 bg-[#C08A2D]/8 p-6 text-small text-[#8A5E12]">
              <strong className="font-semibold">Notice:</strong> This privacy
              policy has not received independent legal review. It uses
              placeholders where business details are missing and must be
              completed before public launch.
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