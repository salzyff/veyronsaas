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
  "intelligent-systems":
    "Intelligent Business Systems (automation & software)",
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

const NEXT_STEPS = [
  "We read every enquiry personally and reply within one business day.",
  "You receive a clear scope, timeline and investment range.",
  "Nothing is built until you approve the proposal.",
];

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

const ERROR_TEXT = "text-[#A6392B]";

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
      next.message =
        "Please provide a little more detail (at least 20 characters).";
    if (!data.preferredContact)
      next.preferredContact = "Please select a preferred contact method.";
    if (!data.privacyConsent)
      next.privacyConsent = "You must consent to our privacy policy.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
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

  /* ── Shared field styling: single hairline underline ─────────── */
  const fieldBase =
    "w-full rounded-none border-0 border-b bg-transparent px-0 py-3 text-[15px] text-midnight transition-colors duration-300 placeholder:text-midnight/30 focus:outline-none focus-visible:outline-none";
  const fieldIdle = "border-midnight/25 focus:border-midnight";
  const fieldError = "border-[#A6392B] focus:border-[#A6392B]";

  const selectField = (hasError: boolean) =>
    cn(fieldBase, "appearance-none pr-10", hasError ? fieldError : fieldIdle);

  const labelCls =
    "block font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-midnight/50";

  const Chevron = () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-midnight/40"
      aria-hidden="true"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );

  return (
    <div className="min-h-screen bg-ivory text-midnight">
      <SEO
        title="Contact — VAYRON Technologies"
        description="Start a project with VAYRON Technologies. Send us your enquiry with project type, budget range and details."
        path="/contact"
      />
      <Navbar />
      <main>
        <section className="container-section pb-28 pt-36 md:pt-44">
          {status === "success" ? (
            <div className="mx-auto max-w-2xl py-20 text-center">
              <div className="mb-10 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center border border-midnight bg-midnight text-ivory">
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
              </div>
              <h2 className="text-h1 font-extrabold tracking-tight">
                Thank you, {data.name.split(" ")[0]}
              </h2>
              {submitMessage && (
                <p className="mx-auto mt-6 max-w-md text-body text-midnight/65">
                  {submitMessage}
                </p>
              )}
              <p className="mx-auto mt-4 max-w-md text-body text-midnight/65">
                We review every message personally and will get back to you
                within one business day with initial thoughts and next steps.
              </p>
              <div className="mt-12">
                <Button variant="outline" asChild={false} onClick={resetForm}>
                  Send another enquiry
                </Button>
              </div>
            </div>
          ) : (
            <div className="max-w-6xl">
              <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
                {/* ── Left: the brief ─────────────────────────────── */}
                <div className="lg:col-span-5">
                  <span className="label">
                    <span className="label-tick" />
                    Contact
                  </span>
                  <h1 className="mt-8 text-h1 font-extrabold text-balance tracking-tight">
                    Start your project.
                  </h1>
                  <p className="mt-6 max-w-md text-body text-midnight/65">
                    Tell us about your organisation, what you want to build and
                    your budget range. We will respond with a clear proposal,
                    a timeline and an investment estimate.
                  </p>

                  <div className="mt-12 border-t border-midnight/12">
                    <h2 className="label mb-6 mt-8">
                      <span className="label-tick" />
                      What happens next
                    </h2>
                    <ol className="space-y-4">
                      {NEXT_STEPS.map((step, i) => (
                        <li key={step} className="flex gap-4">
                          <span className="font-heading text-[11px] font-bold tracking-[0.2em] text-champagne">
                            0{i + 1}
                          </span>
                          <span className="text-small text-midnight/65">
                            {step}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="mt-12 space-y-4 border-t border-midnight/12 pt-8">
                    {SITE_CONFIG.contact.email && (
                      <p className="text-small text-midnight/65">
                        Email:{" "}
                        <a
                          href={`mailto:${SITE_CONFIG.contact.email}`}
                          className="ulink text-midnight"
                        >
                          {SITE_CONFIG.contact.email}
                        </a>
                      </p>
                    )}
                    <p className="text-small text-midnight/65">
                      Serving {SITE_CONFIG.contact.markets.join(", ")} and
                      international markets.
                    </p>
                  </div>
                </div>

                {/* ── Right: the form ──────────────────────────────── */}
                <div className="lg:col-span-7">
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-10"
                    noValidate
                  >
                    {!backendConfigured && (
                      <div className="border border-[#C08A2D]/40 bg-[#C08A2D]/8 p-6">
                        <p className="text-small text-[#8A5E12]">
                          <strong className="font-semibold">Note:</strong> The
                          contact form backend is not configured. Enquiries
                          cannot be submitted until VITE_CONTACT_FORM_ENDPOINT
                          is set. Please email us directly instead.
                        </p>
                      </div>
                    )}

                    <div className="grid gap-10 md:grid-cols-2">
                      <div>
                        <label className={labelCls} htmlFor="name">
                          Full name
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          value={data.name}
                          onChange={handleChange}
                          className={cn(
                            fieldBase,
                            errors.name ? fieldError : fieldIdle
                          )}
                          placeholder="Your name"
                          required
                        />
                        {errors.name && (
                          <p className={cn("mt-2 text-xs", ERROR_TEXT)}>
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className={labelCls} htmlFor="email">
                          Email address
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={data.email}
                          onChange={handleChange}
                          className={cn(
                            fieldBase,
                            errors.email ? fieldError : fieldIdle
                          )}
                          placeholder="you@company.com"
                          required
                        />
                        {errors.email && (
                          <p className={cn("mt-2 text-xs", ERROR_TEXT)}>
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className={labelCls} htmlFor="company">
                        Company or organisation
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        value={data.company}
                        onChange={handleChange}
                        className={cn(fieldBase, fieldIdle)}
                        placeholder="Your company (optional)"
                      />
                    </div>

                    <div className="grid gap-10 md:grid-cols-2">
                      <div>
                        <label className={labelCls} htmlFor="country">
                          Country
                        </label>
                        <div className="relative">
                          <select
                            id="country"
                            name="country"
                            value={data.country}
                            onChange={handleChange}
                            className={selectField(!!errors.country)}
                          >
                            <option value="">Select a country</option>
                            {COUNTRIES.map((c) => (
                              <option key={c.code} value={c.code}>
                                {c.label}
                              </option>
                            ))}
                          </select>
                          <Chevron />
                        </div>
                        {errors.country && (
                          <p className={cn("mt-2 text-xs", ERROR_TEXT)}>
                            {errors.country}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className={labelCls} htmlFor="projectType">
                          Service required
                        </label>
                        <div className="relative">
                          <select
                            id="projectType"
                            name="projectType"
                            value={data.projectType}
                            onChange={handleChange}
                            className={selectField(!!errors.projectType)}
                          >
                            <option value="">Select a service type</option>
                            {Object.entries(PROJECT_TYPES).map(
                              ([value, label]) => (
                                <option
                                  key={value}
                                  value={value as ProjectType}
                                >
                                  {label}
                                </option>
                              )
                            )}
                          </select>
                          <Chevron />
                        </div>
                        {errors.projectType && (
                          <p className={cn("mt-2 text-xs", ERROR_TEXT)}>
                            {errors.projectType}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-10 md:grid-cols-2">
                      <div>
                        <label className={labelCls} htmlFor="budgetRange">
                          Budget range
                        </label>
                        <div className="relative">
                          <select
                            id="budgetRange"
                            name="budgetRange"
                            value={data.budgetRange}
                            onChange={handleChange}
                            className={selectField(!!errors.budgetRange)}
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
                          <Chevron />
                        </div>
                        {errors.budgetRange && (
                          <p className={cn("mt-2 text-xs", ERROR_TEXT)}>
                            {errors.budgetRange}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className={labelCls} htmlFor="preferredContact">
                          Preferred contact method
                        </label>
                        <div className="relative">
                          <select
                            id="preferredContact"
                            name="preferredContact"
                            value={data.preferredContact}
                            onChange={handleChange}
                            className={selectField(!!errors.preferredContact)}
                          >
                            {Object.entries(PREFERRED_CONTACT).map(
                              ([value, label]) => (
                                <option
                                  key={value}
                                  value={value as PreferredContact}
                                >
                                  {label}
                                </option>
                              )
                            )}
                          </select>
                          <Chevron />
                        </div>
                        {errors.preferredContact && (
                          <p className={cn("mt-2 text-xs", ERROR_TEXT)}>
                            {errors.preferredContact}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className={labelCls} htmlFor="message">
                        Tell us about your project
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={data.message}
                        onChange={handleChange}
                        rows={5}
                        className={cn(
                          fieldBase,
                          "resize-none border-b",
                          errors.message ? fieldError : fieldIdle
                        )}
                        placeholder="What do you want to build, and why?"
                      />
                      {errors.message && (
                        <p className={cn("mt-2 text-xs", ERROR_TEXT)}>
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <div className="flex items-start gap-4">
                        <input
                          id="privacyConsent"
                          name="privacyConsent"
                          type="checkbox"
                          checked={data.privacyConsent}
                          onChange={handleChange}
                          className="mt-1 h-4 w-4 shrink-0 rounded-none border border-midnight/30 bg-transparent accent-midnight focus-visible:ring-2 focus-visible:ring-champagne"
                        />
                        <label
                          className="text-small leading-relaxed text-midnight/65"
                          htmlFor="privacyConsent"
                        >
                          I consent to VAYRON Technologies processing my details
                          in accordance with the{" "}
                          <a
                            href="/privacy"
                            className="ulink text-midnight"
                          >
                            Privacy Policy
                          </a>
                          .
                        </label>
                      </div>
                      {errors.privacyConsent && (
                        <p className={cn("mt-2 text-xs", ERROR_TEXT)}>
                          {errors.privacyConsent}
                        </p>
                      )}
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

                    <div className="flex flex-col gap-6 border-t border-midnight/12 pt-8 sm:flex-row sm:items-center sm:justify-between">
                      <p className="max-w-xs text-[11px] text-midnight/45">
                        We do not share your details with any third party.
                      </p>
                      <Button
                        variant="solid"
                        type="submit"
                        disabled={status === "submitting" || !backendConfigured}
                        className="w-full px-8 py-3.5 sm:w-auto"
                      >
                        {status === "submitting" ? "Sending…" : "Send Enquiry"}
                      </Button>
                    </div>

                    {status === "error" && submitMessage && (
                      <p className={cn("text-small", ERROR_TEXT)}>
                        {submitMessage}
                      </p>
                    )}
                  </form>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
};