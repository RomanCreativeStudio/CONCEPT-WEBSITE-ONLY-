# Redesign Notes — Concept 002: Prime Time Tree Service

Comparison is against the live site at
[primetimetreeservice.com](https://primetimetreeservice.com/) (a GoDaddy
Website Builder single-page site), fetched 2026-08-18.

## Problems Identified on the Current Site

- **Single page, no dedicated service pages.** All six services are
  described in a couple of sentences each on the homepage; there's no
  room to explain each service, its benefits, or answer service-specific
  questions — and no dedicated URLs for search engines to rank.
- **Emergency service is easy to miss.** "We provide 24/7 emergency
  service" appears as a small line of text near the hours widget, not as
  a prominent, high-visibility section — despite being one of the
  strongest differentiators for a tree service business.
- **Weak visual hierarchy and generic builder template feel.** The layout
  leans on a stock GoDaddy template structure rather than a distinct,
  premium brand identity.
- **No visible project proof.** There's no gallery, before/after imagery,
  or way to see the quality of past work.
- **Reviews aren't readable as static content.** The "Hear from Our
  Satisfied Clients" section relies on a third-party widget that doesn't
  render as crawlable text, so neither users nor search engines see real
  proof of reputation without the widget loading.
- **No dedicated conversion path beyond a generic contact form.** There's
  a "Contact Us" flow, but no clearly structured, service-specific
  estimate request (no service dropdown, no photo upload, no explicit
  property-address field).
- **Minimal local SEO structure.** Single page, no per-service content, no
  visible breadcrumb or schema beyond a basic `LocalBusiness` block, no
  sitemap/robots visible.
- **No explicit mobile call-to-action pattern.** No sticky mobile bar for
  the two highest-intent actions (call, get an estimate).

## Improvements Made in This Concept

### Conversion
- Every page carries two consistent, high-contrast CTAs: **Get a Free
  Assessment** and **Call (863) 249-0125** (`tel:` link), in the header,
  hero, mid-page sections, and final CTA.
- A dedicated **Estimate Form** (homepage + `/contact/`) with Name, Phone,
  Email, Property Address, Service dropdown, Message, and optional Photo
  Upload — plus client-side validation, a loading state, and a success/
  error message. It's clearly labeled as not yet connected to a live
  backend (see "Remaining Owner-Provided Content" below).
- A **mobile sticky CTA bar** (Call + Get Estimate) fixed to the bottom of
  the screen on small viewports — the single biggest mobile conversion
  lever for a local service business.

### Emergency Visibility
- A large, visually distinct **"Tree Down? Don't Wait."** emergency
  section on the homepage using a dedicated warm red/orange accent color
  (separate from the brand's green/amber palette) so it reads as urgent.
- A dedicated `/services/emergency-tree-service/` page.
- "24/7 Emergency Service" appears in the trust strip, the services grid
  (tagged "24/7"), the FAQ, and the footer.

### Service Presentation
- Six full service pages (`/services/tree-removal/`,
  `/tree-trimming/`, `/tree-pruning/`, `/stump-removal/`,
  `/emergency-tree-service/`, `/tree-health-assessments/`), each with a
  hero, explanation, benefits list, a process outline, service-specific
  FAQs, and related-services cross-links — built from the specific
  language already used for each service on the source site, expanded
  without inventing new claims.

### Trust
- A trust strip using only pre-verified claims (Free Tree Assessments,
  24/7 Emergency Service, Residential Tree Care, Local Service, Tree
  Health Assessments).
- A "Why Prime Time" section built directly from the source site's own
  About copy ("top-quality tree care solutions at fair prices...").
- Reviews are clearly labeled as sample/concept placeholders rather than
  presented as real — an honest stand-in until real, verified reviews are
  available (see `CONTENT_VERIFICATION.md`).

### Visual Proof
- An **Our Work** page with a gallery (lightbox viewer, keyboard and
  screen-reader accessible) and three before/after drag sliders, all
  clearly labeled as concept placeholders — see `ASSET_REPLACEMENT.md` for
  what should replace them.

### Local SEO
- Unique `<title>`, meta description, canonical URL, and Open Graph tags
  on every page.
- `LocalBusiness` JSON-LD (homepage) built from the source site's own
  structured data (hours, geo-coordinates, phone, email, service area).
- `Service` + `FAQPage` + `BreadcrumbList` JSON-LD on each service page;
  `FAQPage` JSON-LD on the dedicated FAQ page.
- A proper heading hierarchy (single `<h1>` per page, structured `<h2>`/
  `<h3>`), descriptive URLs (`/services/tree-removal/`, not `?id=3`),
  breadcrumb navigation, internal cross-linking between services, and a
  `sitemap.xml` / `robots.txt`.
- A single, well-developed **Service Areas** page listing all seven
  verified communities rather than thin, near-duplicate per-city pages —
  there wasn't enough unique, verified content per town to justify seven
  separate landing pages without keyword-stuffing.

### Mobile UX
- Sticky header with a compact mobile nav (logo, call button, hamburger
  menu) and a full-screen slide-in menu.
- A persistent mobile bottom CTA bar (Call + Get Estimate).
- Large tap targets (48px+ buttons), responsive type scale, and
  single-column layouts below 900px for every grid/section.

### Navigation
- Consistent primary nav across all 13 pages: Home / Services / About /
  Our Work / Service Areas / FAQ / Contact, plus breadcrumbs on every
  interior page.

## Architecture Notes

This concept follows Concept 001's (Ridgeline Detail Co.) architecture:
static HTML/CSS/JS with no build step, one shared `css/styles.css` and
`js/main.js`, inline SVG icons (no icon font or CDN), and no external
image dependencies. Because the brief required a true multi-page site
(service hub + 6 service detail pages + About/Our Work/Service
Areas/FAQ/Contact — 13 pages total) rather than 001's single-page format,
each page is its own `index.html` inside a matching folder (e.g.
`services/tree-removal/index.html`), and all internal links are
relative, so the concept works whether opened directly from the
filesystem, deployed at a domain root, or browsed inside this
multi-concept repository.

## Remaining Owner-Provided Content

See `CONTENT_VERIFICATION.md` for the full list. In short, before this
concept could go live:

1. Confirm the "Wauchula" spelling correction and the WhatsApp number.
2. Confirm/replace the Facebook URL and provide any other real social
   links.
3. Provide real photography (gallery, before/after, hero, about) — see
   `ASSET_REPLACEMENT.md`.
4. Provide real, permission-cleared customer reviews to replace the
   labeled sample testimonials.
5. Confirm the arborist certification detail, stump-removal method, and
   residential-vs-commercial scope.
6. Connect the estimate form to a real backend (email service, CRM, or
   form-handling endpoint) — it currently only demonstrates the intended
   UX (validation, loading, success/error states) without sending data
   anywhere.
7. Replace the placeholder canonical/OG/sitemap domain
   (`prime-time-tree-service.concept.example`) with the real production
   domain.

## Update: RCS Concept Design Branding & Imagery Review

A follow-up pass reviewed the live site specifically for real photography
to bring into this concept, and made the concept's "this is a demo, not
the live site" framing more visible:

- **Imagery review:** the live site's photography was inspected and found
  to be licensed Getty Images stock (used on several service cards) plus
  privately-hosted GoDaddy assets (hero background, logo) — none of it
  reusable here without a license, and none of it genuine photography of
  completed Prime Time jobs to begin with. No images were copied from the
  live site. See `ASSET_REPLACEMENT.md` for the full finding and options
  going forward. The concept continues to use clearly labeled,
  non-photographic placeholders.
- **RCS Concept Design branding:** every page now carries a slim
  disclaimer strip at the very top ("RCS Concept Design — a website
  concept for Prime Time Tree Service, created by Roman Creative Studio —
  not the live Prime Time Tree Service website") and an updated footer
  credit line reading "RCS Concept Design — a website concept by Roman
  Creative Studio for Prime Time Tree Service." Prime Time Tree Service
  remains the primary brand throughout the header, hero, and all page
  content; the RCS attribution is scoped to framing this as a concept
  pitch, not as if RCS were the business being advertised.
- No business information, services, service areas, testimonials,
  certifications, hours, or emergency-service claims were changed in this
  pass — this remains a visual/branding update only, per the brief.
