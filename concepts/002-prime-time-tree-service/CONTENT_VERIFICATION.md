# Content Verification — Concept 002: Prime Time Tree Service

This concept was built from the live site at [primetimetreeservice.com](https://primetimetreeservice.com/)
(fetched 2026-08-18) as the source of truth. Only information found on that
site — including its structured data (`LocalBusiness` JSON-LD) — was used.
**No reviews, ratings, certifications, licenses, insurance, years in
business, pricing, team member names, or statistics were invented.**

Everything below needs an explicit **owner confirmation** before this
concept could go live.

## Confirmed from the live site (source of truth)

These were pulled directly from `primetimetreeservice.com` page content or
its embedded `LocalBusiness` JSON-LD and used as-is:

- Business name: **Prime Time Tree Service**
- Location: **Avon Park, FL, USA** (no street address is published on the
  source site — only city/state)
- Phone: **(863) 249-0125**
- Email: **PrimeTimeTreeSvc@gmail.com**
- Tagline used on source site: "Expert Tree Care & Removal"
- Primary CTA on source site: "Get a Free Tree Assessment"
- Services: Tree Removal, Tree Trimming, Tree Pruning, Stump Removal, Tree
  Health Assessments (performed by a "certified arborist" per source
  copy), Emergency Tree Services
- Regular hours (from source site's structured data): **Monday–Saturday,
  9:00 AM – 5:00 PM**; Sunday closed
- Separate claim on source site: **24/7 emergency tree service** ("so
  don't hesitate to call")
- WhatsApp messaging is offered ("Message us on WhatsApp")
- Facebook page linked from source site: `facebook.com/640026915841088`
- About/company blurb (used near-verbatim on the About page): "At Prime
  Time Tree Service, we take pride in providing top-quality tree care
  solutions at fair prices. Whether it's hazardous tree removal, precision
  pruning, trimming or emergency storm cleanup, our experienced crew gets
  the job done right."
- Service area communities listed on source site: Sebring, Lake Placid,
  Bowling Green, Fort Meade, Frostproof, and a town spelled "Watchula" on
  the source site — **this concept uses the corrected spelling "Wauchula,
  FL,"** the real Hardee County city near Bowling Green. **Please confirm
  this is the intended town** (flagged below).
- Approximate geo-coordinates from source site structured data: 27.5958672,
  -81.5061862 (used only in `LocalBusiness` schema, not displayed as text)

## Needs owner confirmation before launch

1. **"Watchula" → "Wauchula" spelling.** The source site lists a service
   area spelled "Watchula." This concept assumes that's a typo for
   Wauchula, FL (a real town near Bowling Green) and uses the corrected
   spelling throughout. **Please confirm.**
2. **WhatsApp number.** The source site says "Message us on WhatsApp" but
   does not publish a WhatsApp-specific number or link. This concept links
   WhatsApp buttons to `wa.me/18632490125` (the main business phone
   number) as a reasonable assumption. **Please confirm this is the
   correct WhatsApp number**, or provide the correct one.
3. **Facebook page URL.** The source site links to
   `facebook.com/640026915841088` (a numeric page-ID URL). **Please
   confirm this is current** and provide a vanity URL (e.g.
   `facebook.com/PrimeTimeTreeService`) if one exists.
4. **No street address.** Only "Avon Park, FL" is published. If there's a
   mailing/service address suitable for display (not necessarily a public
   storefront), provide it for the footer, Contact page, and structured
   data.
5. **"Certified arborist" credential.** The source site states assessments
   are performed by "our certified arborist." This concept repeats that
   claim on the Tree Health Assessments page and homepage. **Please
   confirm the specific certification/credential** (e.g. ISA Certified
   Arborist and certificate number) so it can be stated precisely, or let
   us know if the general phrase should be softened.
6. **Stump removal method.** The source site doesn't specify whether stump
   removal means grinding, full extraction, or both. This concept avoids
   naming a specific method. **Please confirm** so the service page can be
   more specific.
7. **Reviews.** The source site has a "Hear from Our Satisfied Clients"
   section, but its content is loaded by a third-party widget that
   wasn't retrievable as static text. **No real reviews were available to
   use.** This concept uses clearly labeled "Sample / Concept Testimonial"
   placeholders on the homepage. Replace with real, verified reviews (e.g.
   pulled from Google) before launch — see `ASSET_REPLACEMENT.md`.
8. **Residential vs. commercial service.** This concept's trust strip says
   "Residential Tree Care" (per the project brief). **Please confirm**
   whether commercial/business properties are also served, so that claim
   can be corrected if needed.
9. **Domain name.** All canonical URLs, Open Graph URLs, `sitemap.xml`, and
   `robots.txt` in this concept use a placeholder domain,
   `prime-time-tree-service.concept.example`, since this concept does not
   control `primetimetreeservice.com`. **Before launch, replace every
   instance of the placeholder domain with the real production domain.**
10. **Form backend.** The "Request Your Free Tree Assessment" form (on the
    homepage and the Contact page) is front-end only — see the note in
    `REDESIGN_NOTES.md` for integration requirements. No submissions are
    currently sent anywhere.
11. **Social accounts beyond Facebook/WhatsApp.** No Instagram, Google
    Business Profile, or other social links were found on the source site,
    so none are included. If these exist, they can be added.

## Explicitly NOT included (no source found)

- Star ratings / review counts
- Years in business / founding date
- License or insurance claims
- Pricing or price ranges
- Named team members
- Awards or specific certifications beyond the general "certified arborist"
  phrase already on the source site
