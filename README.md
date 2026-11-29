# VAYRON Technologies

Premium international technology agency website — complete ground-up redesign.

## Design direction

**Studio Editorial** — a light-first design language built on paper, ink and a single metal accent. The site reads like a well-set publication, not a template.

- **Base:** ivory paper `#F5F2EB` across the site
- **Ink:** midnight `#101820` for type and structural borders
- **Accent:** champagne `#D5B98C` used sparingly — rules, numerals, hover
- **Muted:** mist `#77838B` and ink-at-opacity for secondary copy

Midnight bands (process, closing CTA, footer) interrupt the ivory to create rhythm and to mark the emotional high points of the page.

**Typography**

- Headings: Manrope — tight tracking, heavy weights, large fluid sizes
- Body: Inter — relaxed measure, `1.75` line-height for readability

**Structural devices**

- Hairline rules (1px ink at 12%) replace cards — every section is a list
- Editorial index rows with numerals `01 → 04`
- Micro-labels with a champagne tick before every heading
- Zero rounded corners, zero gradients, zero decorative blobs

## Layout identity per page

| Route | Identity |
|-------|----------|
| `/` | Typographic hero with a composed capabilities index, then alternating editorial list sections and midnight bands |
| `/services` | Sticky left identity column, hairline-separated deliverable rows |
| `/work` | Wide project rows with truthful status chips, grouped by category |
| `/about` | Numbered commitments, then bordered capability/markets panels |
| `/contact` | Editorial brief on the left, single-hairline-underline form on the right |
| `/privacy`, `/terms` | Sticky legal label with a hairline-divided document |

## Accessibility

- Visible `:focus-visible` outlines in midnight at 3px offset
- `prefers-reduced-motion` honoured — all `Reveal` entrances collapse to static
- Body text ≥ 4.5:1 contrast on ivory (ink at 60–70% opacity); ivory at 60% on midnight ≥ 4.5:1
- Error states carry both a red border and a text message, never colour alone

## Tech stack

React 19, Vite 8, TypeScript, Tailwind CSS 3, Framer Motion, Lucide icons, React Router 7, react-helmet-async, Vitest.

## Commands

```bash
npm install
npm run dev      # dev server
npm run build    # production build to /dist
npm run preview  # preview production build
npm run test     # run test suite
```

## Environment configuration

Copy `.env.example` to `.env.local` or set these in your deployment platform:

```
VITE_SITE_URL=                  # Production domain (canonical URLs, Open Graph)
VITE_CONTACT_FORM_ENDPOINT=     # Contact form backend endpoint
VITE_CONTACT_EMAIL=             # Contact email displayed on the site
```

When `VITE_CONTACT_FORM_ENDPOINT` is not set, the contact form shows a clear "backend not configured" notice and disables submission instead of falsely confirming it. No secrets are bundled in frontend code.

## Deploying an SPA

Configure a fallback to `index.html` so deep links work.

- **Vercel:** `vercel.json` rewrite to `/index.html`
- **Netlify:** `_redirects` with `/* /index.html 200`
- **Cloudflare Pages:** `_redirects` file or dashboard rule
- **S3 + CloudFront:** CloudFront function or Lambda@Edge rewrite

## Legal pages

`/privacy` and `/terms` carry notices that they have not received independent legal review. Complete all business placeholders and obtain legal review before public launch.

## Pre-launch checklist

- [ ] Set `VITE_SITE_URL` to the real production domain
- [ ] Set `VITE_CONTACT_FORM_ENDPOINT` to a working backend
- [ ] Set `VITE_CONTACT_EMAIL` to a confirmed business email
- [ ] Complete legal page placeholders and obtain legal review
- [ ] Confirm trademark/domain clearance for "VAYRON Technologies"
- [ ] Configure SPA fallback on your hosting platform

## Honesty

No client results, testimonials, statistics, or logos are fabricated. All portfolio work is labelled by status (client project, internal product, or concept demonstration).

## Quality verification

- **TypeScript:** `tsc --noEmit` passes clean
- **Tests:** 15/15 passing across 3 test files
- **Build:** production build succeeds (~517 KB JS, ~21 KB CSS)
- **Routes:** all 7 routes return HTTP 200