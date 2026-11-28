/**
 * Central site configuration.
 *
 * All business contact details, social URLs and the production domain are
 * configured here. Only values that have been confirmed should be present.
 * Missing values result in the corresponding UI element being hidden.
 *
 * Before public launch, replace placeholder values with confirmed business
 * details. Do not invent email addresses, phone numbers, addresses or social
 * media handles.
 */

export interface ContactDetails {
  email: string | null;
  phone: string | null;
  address: string | null;
  markets: string[];
}

export interface SocialLink {
  label: string;
  url: string | null;
  icon: "github" | "linkedin" | "x" | "instagram";
}

export interface SiteConfig {
  name: string;
  tagline: string;
  productionUrl: string | null;
  contact: ContactDetails;
  social: SocialLink[];
  currencies: {
    code: string;
    symbol: string;
    label: string;
    ranges: Array<{ value: string; label: string }>;
  }[];
}

// No production domain is configured. Do not invent one.
// Set VITE_SITE_URL at deploy time, or leave null for local development.
const PRODUCTION_URL =
  typeof import.meta.env.VITE_SITE_URL === "string"
    ? import.meta.env.VITE_SITE_URL
    : null;

// Only email is provided as a possible contact channel. It is displayed only
// when present. No phone number or address is assumed.
export const SITE_CONFIG: SiteConfig = {
  name: "VAYRON Technologies",
  tagline: "Built for what comes next.",
  productionUrl: PRODUCTION_URL,
  contact: {
    email: typeof import.meta.env.VITE_CONTACT_EMAIL === "string"
      ? import.meta.env.VITE_CONTACT_EMAIL
      : null,
    phone: null,
    address: null,
    markets: ["Nigeria", "United Kingdom", "United States", "Canada"],
  },
  social: [
    {
      label: "GitHub",
      url: null,
      icon: "github",
    },
    {
      label: "LinkedIn",
      url: null,
      icon: "linkedin",
    },
  ],
  currencies: [
    {
      code: "NGN",
      symbol: "₦",
      label: "Nigerian Naira",
      ranges: [
        { value: "ngn-under-150k", label: "Below ₦150,000" },
        { value: "ngn-150k-300k", label: "₦150,000–₦300,000" },
        { value: "ngn-300k-600k", label: "₦300,000–₦600,000" },
        { value: "ngn-600k-1m", label: "₦600,000–₦1,000,000" },
        { value: "ngn-over-1m", label: "Above ₦1,000,000" },
        { value: "ngn-unsure", label: "Not sure yet" },
      ],
    },
    {
      code: "USD",
      symbol: "$",
      label: "US Dollar",
      ranges: [
        { value: "usd-under-300", label: "Below $300" },
        { value: "usd-300-600", label: "$300–$600" },
        { value: "usd-600-1200", label: "$600–$1,200" },
        { value: "usd-1200-3000", label: "$1,200–$3,000" },
        { value: "usd-over-3000", label: "Above $3,000" },
        { value: "usd-unsure", label: "Not sure yet" },
      ],
    },
    {
      code: "GBP",
      symbol: "£",
      label: "British Pound",
      ranges: [
        { value: "gbp-under-250", label: "Below £250" },
        { value: "gbp-250-500", label: "£250–£500" },
        { value: "gbp-500-1000", label: "£500–£1,000" },
        { value: "gbp-1000-2500", label: "£1,000–£2,500" },
        { value: "gbp-over-2500", label: "Above £2,500" },
        { value: "gbp-unsure", label: "Not sure yet" },
      ],
    },
    {
      code: "CAD",
      symbol: "C$",
      label: "Canadian Dollar",
      ranges: [
        { value: "cad-under-400", label: "Below C$400" },
        { value: "cad-400-800", label: "C$400–C$800" },
        { value: "cad-800-1600", label: "C$800–C$1,600" },
        { value: "cad-1600-4000", label: "C$1,600–C$4,000" },
        { value: "cad-over-4000", label: "Above C$4,000" },
        { value: "cad-unsure", label: "Not sure yet" },
      ],
    },
    {
      code: "EUR",
      symbol: "€",
      label: "Euro",
      ranges: [
        { value: "eur-under-280", label: "Below €280" },
        { value: "eur-280-560", label: "€280–€560" },
        { value: "eur-560-1120", label: "€560–€1,120" },
        { value: "eur-1120-2800", label: "€1,120–€2,800" },
        { value: "eur-over-2800", label: "Above €2,800" },
        { value: "eur-unsure", label: "Not sure yet" },
      ],
    },
  ],
};

export const SERVICE_CATEGORIES = [
  {
    id: "digital-experiences",
    title: "Digital Experiences",
    description:
      "Websites, landing pages and web applications designed to represent your business with clarity and precision.",
  },
  {
    id: "e-commerce",
    title: "E-commerce Solutions",
    description:
      "Online stores and product experiences built to sell, with reliable checkout, inventory and order handling.",
  },
  {
    id: "intelligent-systems",
    title: "Intelligent Business Systems",
    description:
      "Custom software, business process automation and practical AI integration that remove manual work.",
  },
  {
    id: "technology-support",
    title: "Technology Support",
    description:
      "Ongoing website maintenance, performance optimisation, technical support and hosting assistance.",
  },
] as const;

export const CONTACT_FORM_ENDPOINT =
  typeof import.meta.env.VITE_CONTACT_FORM_ENDPOINT === "string"
    ? import.meta.env.VITE_CONTACT_FORM_ENDPOINT
    : null;

export const FORM_SUBMISSION_TIMEOUT_MS = 10000;
