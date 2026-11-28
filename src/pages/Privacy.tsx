import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/ui/SEO";
import { SITE_CONFIG } from "@/config/site";

export const Privacy = () => (
  <div className="min-h-screen flex flex-col bg-midnight text-ivory">
    <SEO
      title="Privacy Policy — VAYRON Technologies"
      description="How VAYRON Technologies collects, uses and protects information you submit through the contact form."
      path="/privacy"
    />
    <Navbar />
    <main className="flex-grow">
      <section className="container-section px-6">
        <div className="mx-auto text-center max-w-4xl mb-24">
          <span className="eyebrow">Privacy</span>
          <h1 className="text-h1 font-heading font-bold mb-10 tracking-tight">
            Privacy Policy
          </h1>
        </div>

        <div className="max-w-2xl mx-auto">
          <p className="text-amber-300 text-[12px] mb-16">
            <strong>Notice:</strong> This privacy policy has not received
            independent legal review. It uses placeholders where business
            details are missing and must be completed before public launch.
          </p>

          <h2 className="text-h3 font-heading font-bold mb-6 mt-16 tracking-tight text-ivory">
            1. Information we collect
          </h2>
          <p className="text-small text-slate-400 mb-4 leading-relaxed">
            When you submit the contact form, we collect:
          </p>
          <ul className="list-disc list-inside text-small text-slate-400 mb-12 space-y-3 leading-relaxed">
            <li>Your full name</li>
            <li>Your email address</li>
            <li>Your company or organisation (optional)</li>
            <li>Your country</li>
            <li>The service you are interested in</li>
            <li>Your budget range</li>
            <li>Your preferred contact method</li>
            <li>Your project description</li>
            <li>Your privacy consent</li>
          </ul>

          <h2 className="text-h3 font-heading font-bold mb-6 mt-16 tracking-tight text-ivory">
            2. How we use your information
          </h2>
          <p className="text-small text-slate-400 mb-12 leading-relaxed">
            We use your information to respond to your enquiry, discuss your
            project and provide proposals. We do not share your details with
            any third party except as needed to deliver our services or as
            required by law.
          </p>

          <h2 className="text-h3 font-heading font-bold mb-6 mt-16 tracking-tight text-ivory">
            3. Third-party services
          </h2>
          <p className="text-small text-slate-400 mb-12 leading-relaxed">
            Form submissions may be processed by a third-party form service if
            VITE_CONTACT_FORM_ENDPOINT is configured. The endpoint and any
            associated credentials are configured server-side and are not
            exposed in frontend code.
          </p>

          <h2 className="text-h3 font-heading font-bold mb-6 mt-16 tracking-tight text-ivory">
            4. Data retention
          </h2>
          <p className="text-small text-slate-400 mb-12 leading-relaxed">
            Enquiry data is retained only as long as necessary to respond to
            your request and for ordinary business record-keeping. You may
            request deletion at any time.
          </p>

          <h2 className="text-h3 font-heading font-bold mb-6 mt-16 tracking-tight text-ivory">
            5. Your rights
          </h2>
          <p className="text-small text-slate-400 mb-12 leading-relaxed">
            You may request access to, correction of or deletion of your
            personal information by contacting us using the details below.
          </p>

          <h2 className="text-h3 font-heading font-bold mb-6 mt-16 tracking-tight text-ivory">
            6. Contact us about privacy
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
