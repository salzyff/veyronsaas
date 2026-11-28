import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { SEO } from "@/components/ui/SEO";
import {
  submitContactForm,
  ContactServiceError,
} from "@/lib/contactService";
import { SITE_CONFIG, CONTACT_FORM_ENDPOINT } from "@/config/site";

type ProjectType =
  | "digital-experiences"
  | "e-commerce"
  | "intelligent-systems"
  | "technology-support"
  | "unsure";

type BudgetRange =
  | "ngn-under-150k"
  | "ngn-150k-300k"
  | "ngn-300k-600k"
  | "ngn-600k-1m"
  | "ngn-over-1m"
  | "ngn-unsure"
  | "usd-under-300"
  | "usd-300-600"
  | "usd-600-1200"
  | "usd-1200-3000"
  | "usd-over-3000"
  | "usd-unsure"
  | "gbp-under-250"
  | "gbp-250-500"
  | "gbp-500-1000"
  | "gbp-1000-2500"
  | "gbp-over-2500"
  | "gbp-unsure"
  | "cad-under-400"
  | "cad-400-800"
  | "cad-800-1600"
  | "cad-1600-4000"
  | "cad-over-4000"
  | "cad-unsure"
  | "eur-under-280"
  | "eur-280-560"
  | "eur-560-1120"
  | "eur-1120-2800"
  | "eur-over-2800"
  | "eur-unsure";

type PreferredContact = "email" | "phone";

interface FormData {
  name: string;
  email: string;
  company: string;
  country: string;
  projectType: ProjectType;
  budgetRange: BudgetRange;
  message: string;
  preferredContact: PreferredContact;
  privacyConsent: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  company?: string;
  country?: string;
  projectType?: string;
  budgetRange?: string;
  message?: string;
  preferredContact?: string;
  privacyConsent?: string;
}

const PROJECT_TYPES: Record<ProjectType, string> = {
  "digital-experiences": "Digital Experiences (websites & web apps)",
  "e-commerce": "E-commerce Solutions (online stores)",
  "intelligent-systems": "Intelligent Business Systems (automation & software)",
  "technology-support": "Technology Support (maintenance & hosting)",
  unsure: "Not sure yet — I would like advice",
};

const COUNTRIES = [
  { code: "NG", label: "Nigeria" },
  { code: "GB", label: "United Kingdom" },
  { code: "US", label: "United States" },
  { code: "CA", label: "Canada" },
  { code: "OTHER", label: "Other" },
];

const PREFERRED_CONTACT: Record<PreferredContact, string> = {
  email: "Email",
  phone: "Phone",
};

const initialData: FormData = {
  name: "",
  email: "",
  company: "",
  country: "",
  projectType: "unsure",
  budgetRange: "usd-unsure",
  message: "",
  preferredContact: "email",
  privacyConsent: false,
};

export const Contact = () => {
  const [data, setData] = React.useState<FormData>(initialData);
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [status, setStatus] = React.useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [submitMessage, setSubmitMessage] = React.useState<string | null>(null);

  const backendConfigured = !!CONTACT_FORM_ENDPOINT;

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!data.name.trim()) next.name = "Please enter your full name.";
    if (!data.email.trim()) next.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
      next.email = "Please enter a valid email address.";
    if (!data.country.trim()) next.country = "Please select a country.";
    if (!data.projectType)
      next.projectType = "Please select a service required.";
    if (!data.budgetRange)
      next.budgetRange = "Please select a budget range.";
    if (!data.message.trim()) next.message = "Please describe your project.";
    else if (data.message.trim().length < 20)
      next.message = "Please provide a little more detail (at least 20 characters).";
    if (!data.preferredContact)
      next.preferredContact = "Please select a preferred contact method.";
    if (!data.privacyConsent)
      next.privacyConsent = "You must consent to our privacy policy.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<
      | HTMLInputElement
      | HTMLSelectElement
      | HTMLTextAreaElement
    >
  ) => {
    const target = e.target as HTMLInputElement & {
      name: keyof FormData;
      value: string;
      checked?: boolean;
    };
    const { name, type, value, checked } = target;
    setData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    setSubmitMessage(null);

    try {
      const payload = {
        name: data.name.trim(),
        email: data.email.trim(),
        company: data.company.trim(),
        country: data.country,
        serviceRequired: data.projectType,
        projectDescription: data.message.trim(),
        budgetRange: data.budgetRange,
        preferredContact: data.preferredContact,
        privacyConsent: data.privacyConsent,
      };

      const result = await submitContactForm(payload as never);
      setStatus("success");
      setSubmitMessage(result.message || "Your enquiry has been received.");
    } catch (error) {
      if (error instanceof ContactServiceError) {
        setStatus("error");
        setSubmitMessage(error.message);
      } else {
        setStatus("error");
        setSubmitMessage(
          "Unable to send your message. Please try again or contact us directly."
        );
      }
    } finally {
      setStatus("idle");
    }
  };

  const resetForm = () => {
    setData(initialData);
    setErrors({});
    setStatus("idle");
    setSubmitMessage(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-midnight text-ivory">
      <SEO
        title="Contact — VAYRON Technologies"
        description="Start a project with VAYRON Technologies. Send us your enquiry with project type, budget range and details."
        path="/contact"
      />
      <Navbar />
      <main className="flex-grow">
        <section className="container-section px-6">
          {status === "success" ? (
            <div className="mx-auto text-center max-w-2xl py-28">
              <div className="flex justify-center mb-12">
                <div className="w-16 h-16 rounded-none border border-champagne flex items-center justify-center bg-champagne text-midnight">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
              </div>
              <h2 className="text-h1 font-heading font-bold mb-8 tracking-tight">
                Thank you, {data.name.split(" ")[0]}
              </h2>
              {submitMessage && (
                <p className="text-small text-slate-400 mb-14 leading-relaxed max-w-lg mx-auto">
                  {submitMessage}
                </p>
              )}
              <p className="text-small text-slate-400 mb-16 leading-relaxed">
                We review every message personally and will get back to you
                within one business day with initial thoughts and next steps.
              </p>
              <Button variant="primary" asChild={false} onClick={resetForm}>
                Send another enquiry
              </Button>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-24">
                <div className="space-y-12">
                  <span className="eyebrow">Contact</span>
                  <h1 className="text-h1 font-heading font-bold mb-10 text-balance tracking-tight">
                    Start your project
                  </h1>
                  <p className="text-small text-slate-400 leading-relaxed max-w-lg">
                    Tell us about your organisation, what you want to build and
                    your budget range. We will respond with a clear proposal,
                    timeline and investment estimate.
                  </p>
                  <div className="space-y-10 mt-12">
                    {SITE_CONFIG.contact.email && (
                      <div className="flex items-start gap-5">
                        <span className="text-champagne shrink-0 mt-[5px]">
                          ✉
                        </span>
                        <p className="text-small text-slate-400 leading-relaxed">
                          <a
                            href={`mailto:${SITE_CONFIG.contact.email}`}
                            className="text-champagne hover:text-ivory transition-colors duration-300 underline underline-offset-4"
                          >
                            {SITE_CONFIG.contact.email}
                          </a>
                        </p>
                      </div>
                    )}
                    <div className="flex items-start gap-5">
                      <span className="text-champagne shrink-0 mt-[5px]">
                        🌍
                      </span>
                      <p className="text-small text-slate-400 leading-relaxed">
                        Serving {SITE_CONFIG.contact.markets.join(", ")} and international markets
                      </p>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-10" noValidate>
                  {!backendConfigured && (
                    <div className="rounded-none border border-white/5 bg-[#0F1726]/30 p-8">
                      <p className="text-amber-300 text-small">
                        The contact form backend is not configured. Enquiries
                        cannot be submitted until VITE_CONTACT_FORM_ENDPOINT is
                        set. Please email us directly instead.
                      </p>
                    </div>
                  )}

                  <div className="grid md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                      <label
                        className="text-slate-300 text-[11px] font-medium uppercase tracking-wider block"
                        htmlFor="name"
                      >
                        Full name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={data.name}
                        onChange={handleChange}
                        className={cn(
                          "w-full px-5 py-4 rounded-none border bg-midnight/30 text-ivory placeholder-slate-600 focus:ring-1 focus:ring-champagne transition-colors duration-300",
                          errors.name ? "border-red-500" : "border-white/10"
                        )}
                        placeholder="Your name"
                        required
                      />
                      {errors.name && (
                        <p className="text-red-400 text-xs mt-1">
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div className="space-y-4">
                      <label
                        className="text-slate-300 text-[11px] font-medium uppercase tracking-wider block"
                        htmlFor="email"
                      >
                        Email address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={data.email}
                        onChange={handleChange}
                        className={cn(
                          "w-full px-5 py-4 rounded-none border bg-midnight/30 text-ivory placeholder-slate-600 focus:ring-1 focus:ring-champagne transition-colors duration-300",
                          errors.email ? "border-red-500" : "border-white/10"
                        )}
                        placeholder="you@company.com"
                        required
                      />
                      {errors.email && (
                        <p className="text-red-400 text-xs mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label
                      className="text-slate-300 text-[11px] font-medium uppercase tracking-wider block"
                      htmlFor="company"
                    >
                      Company or organisation
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={data.company}
                      onChange={handleChange}
                      className="w-full px-5 py-4 rounded-none border bg-midnight/30 text-ivory placeholder-slate-600 focus:ring-1 focus:ring-champagne transition-colors duration-300 border-white/10"
                      placeholder="Your company (optional)"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                      <label
                        className="text-slate-300 text-[11px] font-medium uppercase tracking-wider block"
                        htmlFor="country"
                      >
                        Country
                      </label>
                      <select
                        id="country"
                        name="country"
                        value={data.country}
                        onChange={handleChange}
                        className="w-full px-5 py-4 rounded-none border bg-midnight/30 text-ivory focus:ring-1 focus:ring-champagne transition-colors duration-300 border-white/10 appearance-none"
                      >
                        <option value="">Select a country</option>
                        {COUNTRIES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                      {errors.country && (
                        <p className="text-red-400 text-xs mt-1">
                          {errors.country}
                        </p>
                      )}
                    </div>
                    <div className="space-y-4">
                      <label
                        className="text-slate-300 text-[11px] font-medium uppercase tracking-wider block"
                        htmlFor="projectType"
                      >
                        Service required
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        value={data.projectType}
                        onChange={handleChange}
                        className="w-full px-5 py-4 rounded-none border bg-midnight/30 text-ivory focus:ring-1 focus:ring-champagne transition-colors duration-300 border-white/10 appearance-none"
                      >
                        <option value="">Select a service type</option>
                        {Object.entries(PROJECT_TYPES).map(
                          ([value, label]) => (
                            <option key={value} value={value as ProjectType}>
                              {label}
                            </option>
                          )
                        )}
                      </select>
                      {errors.projectType && (
                        <p className="text-red-400 text-xs mt-1">
                          {errors.projectType}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                      <label
                        className="text-slate-300 text-[11px] font-medium uppercase tracking-wider block"
                        htmlFor="budgetRange"
                      >
                        Budget range
                      </label>
                      <select
                        id="budgetRange"
                        name="budgetRange"
                        value={data.budgetRange}
                        onChange={handleChange}
                        className="w-full px-5 py-4 rounded-none border bg-midnight/30 text-ivory focus:ring-1 focus:ring-champagne transition-colors duration-300 border-white/10 appearance-none"
                      >
                        <option value="">Select a budget range</option>
                        {SITE_CONFIG.currencies.flatMap((currency) =>
                          currency.ranges.map((r) => (
                            <option
                              key={r.value}
                              value={r.value as BudgetRange}
                            >
                              [{currency.code}] {r.label}
                            </option>
                          ))
                        )}
                      </select>
                      {errors.budgetRange && (
                        <p className="text-red-400 text-xs mt-1">
                          {errors.budgetRange}
                        </p>
                      )}
                    </div>
                    <div className="space-y-4">
                      <label
                        className="text-slate-300 text-[11px] font-medium uppercase tracking-wider block"
                        htmlFor="preferredContact"
                      >
                        Preferred contact method
                      </label>
                      <select
                        id="preferredContact"
                        name="preferredContact"
                        value={data.preferredContact}
                        onChange={handleChange}
                        className="w-full px-5 py-4 rounded-none border bg-midnight/30 text-ivory focus:ring-1 focus:ring-champagne transition-colors duration-300 border-white/10 appearance-none"
                      >
                        {Object.entries(PREFERRED_CONTACT).map(
                          ([value, label]) => (
                            <option key={value} value={value as PreferredContact}>
                              {label}
                            </option>
                          )
                        )}
                      </select>
                      {errors.preferredContact && (
                        <p className="text-red-400 text-xs mt-1">
                          {errors.preferredContact}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label
                      className="text-slate-300 text-[11px] font-medium uppercase tracking-wider block"
                      htmlFor="message"
                    >
                      Tell us about your project
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={data.message}
                      onChange={handleChange}
                      rows={6}
                      className="w-full px-5 py-4 rounded-none border bg-midnight/30 text-ivory placeholder-slate-600 focus:ring-1 focus:ring-champagne transition-colors duration-300 border-white/10"
                      placeholder="What do you want to build, and why?"
                    />
                    {errors.message && (
                      <p className="text-red-400 text-xs mt-1">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start gap-5">
                      <input
                        id="privacyConsent"
                        name="privacyConsent"
                        type="checkbox"
                        checked={data.privacyConsent}
                        onChange={handleChange}
                        className="mt-[3px] rounded-none border bg-midnight/30 text-champagne focus:ring-champagne transition-colors duration-300 border-white/10"
                      />
                      <label
                        className="text-small text-slate-400 leading-relaxed"
                        htmlFor="privacyConsent"
                      >
                        I consent to VAYRON Technologies processing my details
                        in accordance with the{" "}
                        <a
                          href="/privacy"
                          className="text-champagne hover:text-ivory transition-colors duration-300 underline underline-offset-4"
                        >
                          Privacy Policy
                        </a>
                        .
                      </label>
                      {errors.privacyConsent && (
                        <p className="text-red-400 text-xs mt-1">
                          {errors.privacyConsent}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Honeypot — hidden from users, filled by bots */}
                  <input
                    name="_confirm"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    style={{
                      position: "absolute",
                      left: "-9999px",
                      width: "1px",
                      height: "1px",
                      overflow: "hidden",
                    }}
                    aria-hidden="true"
                  />

                  <p className="text-[11px] text-slate-600">
                    We do not share your details with any third party.
                  </p>

                  <Button
                    variant="primary"
                    type="submit"
                    disabled={status === "submitting" || !backendConfigured}
                    className="w-full py-4"
                  >
                    {status === "submitting" ? "Sending…" : "Send Enquiry"}
                  </Button>
                  {status === "error" && submitMessage && (
                    <p className="text-red-400 text-xs mt-4">
                      {submitMessage}
                    </p>
                  )}
                </form>
              </div>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
};
