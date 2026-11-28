# VAYRON Technologies

Premium international technology agency brand identity and production website — editorial design overhaul.

## Brand

- **Name:** VAYRON Technologies (provisional working brand name — trademark and domain clearance NOT completed)
- **Tagline:** Built for what comes next.
- **Colours:** Midnight `#101820`, Champagne `#D5B98C`, Ivory `#F5F2EB`, Slate `#77838B`
- **Typography:** Headings — Manrope; Body — Inter
- **Logo:** Geometric V monogram + custom wordmark (`src/components/ui/Logo.tsx`)

## Design direction

Premium, restrained, editorial technology brand.

- Strong typographic hero composition with clear visual hierarchy
- Intentional white space; no gradients, no glowing effects, no floating decorative shapes
- No rounded cards; zero-border-radius design language
- Consistent border radii: none (`rounded-none`)
- No fake statistics, testimonials, or client claims
- Each page has its own layout identity while maintaining consistent branding

## Tech stack

React, Vite, TypeScript, Tailwind CSS, Framer Motion, Lucide icons, React Router, react-helmet-async, Vitest.

## Getting started

```bash
npm install
npm run dev      # dev server at http://localhost:5173
npm run build    # production build to /dist
npm run preview  # preview production build locally
npm run test     # run test suite
```

## Site structure

- `src/pages` — Home, Services, Work, About, Contact, Privacy, Terms
- `src/components/layout` — Navbar, Footer
- `src/components/ui` — Button, Logo, Wordmark, SectionHeader, SEO, Container
- `src/components/sections` — Homepage sections (Hero, ServicesOverview, HowWeWork, WhyChoose, PortfolioPreview, FAQ, CTA)
- `src/config` — Site configuration (`site.ts`)
- `src/data` — Services, portfolio, FAQ, navigation content
- `src/lib` — Utilities, contact form service
- `src/test` — Test setup

## Routes

| Route | Purpose |
|-------|---------|
| `/` | Homepage — typographic hero, services, process, approach, selected work, FAQ, CTA |
| `/services` | Four service categories with editorial two-column layout |
| `/work` | Portfolio (client projects, internal products, concept demonstrations) |
| `/about` | Company positioning and beliefs |
| `/contact` | Project enquiry form with validation, international budgets, success/error states |
| `/privacy` | Privacy policy |
| `/terms` | Terms of use |

## Environment configuration

Copy `.env.example` to `.env.local` (development) or set these variables in your deployment platform:

```
VITE_SITE_URL=                      # Production domain (for canonical URLs, Open Graph)
VITE_CONTACT_FORM_ENDPOINT=         # Contact form backend endpoint
VITE_CONTACT_EMAIL=                 # Contact email displayed on the site
```

### Contact form backend configuration

The contact form submits to `VITE_CONTACT_FORM_ENDPOINT`. When not set, the form shows a clear "backend not configured" message instead of falsely confirming submission.

**Steps to connect the contact form to a real inbox:**

1. Choose a form-handling service (Formspree, Netlify Forms, AWS API Gateway + Lambda, or your own API).
2. Create an endpoint that accepts `POST` JSON with the contact form fields.
3. Set `VITE_CONTACT_FORM_ENDPOINT` to that endpoint URL at deploy time.
4. Implement backend validation: require all fields, validate email format, enforce message minimum length, require privacy consent, and reject submissions where the honeypot field (`_confirm`) is populated.
5. Return `{ success: true, message: "..." }` on success, or an appropriate HTTP error status on failure.

No API keys or secrets are bundled in frontend code. The endpoint URL is the only configuration needed.

## SPA routing configuration

The application is a single-page app. When deploying to a static host, configure SPA fallback so that refreshing `/services`, `/work`, `/about`, `/contact`, `/privacy`, or `/terms` serves `index.html` instead of producing a 404.

- **Vercel:** Add a `vercel.json` with a rewrite rule to `index.html`.
- **Netlify:** Add a `_redirects` file with `/* /index.html 200`.
- **Cloudflare Pages:** Add a `_redirects` file or configure in dashboard.
- **S3 + CloudFront:** Use CloudFront functions or Lambda@Edge to rewrite to `index.html`.

## Legal page placeholders

The `/privacy` and `/terms` pages contain placeholder notices stating they have not received independent legal review. Before public launch:

- Complete all business detail placeholders (email, company name, address if applicable).
- Have the documents reviewed by legal counsel.
- Remove the placeholder notices.

## Pre-launch checklist

- [ ] Set `VITE_SITE_URL` to the real production domain
- [ ] Set `VITE_CONTACT_FORM_ENDPOINT` to a working backend
- [ ] Set `VITE_CONTACT_EMAIL` to a confirmed business email
- [ ] Complete legal page placeholders and obtain legal review
- [ ] Confirm trademark/domain clearance for "VAYRON Technologies"
- [ ] Configure SPA fallback on your hosting platform
- [ ] Verify no secrets are committed to version control

## Honesty

No client results, testimonials, statistics, or logos are fabricated. All portfolio work is clearly labelled by status (client project, internal product, or concept demonstration). No claims are made that cannot be verified.

## Testing

```bash
npm run test
```

Tests cover contact form validation, submission success/error handling, duplicate submission prevention, and mobile navigation behaviour.

- **TypeScript:** `tsc --noEmit` passes clean
- **Tests:** 15/15 passing across 3 test files
- **Build:** Production build succeeds (~513 KB JS, ~18 KB CSS)
- **Routes:** All 7 routes return HTTP 200
