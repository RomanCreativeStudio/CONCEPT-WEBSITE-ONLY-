# Ace Of Fades — Concept 001

RCS Concept Design by Roman Creative Studio.

**This is a concept/demonstration website only. It is NOT a live production
site for Ace Of Fades.** No real booking system, payment processor, or
Square integration is connected. No business facts (address, phone, hours,
pricing, owner biography, reviews, social accounts) have been invented —
every unknown is shown as a clearly labeled placeholder.

## What this is

A single-page concept site showing how Ace Of Fades could present itself
online: hero, services with sample/concept pricing, a concept booking-flow
UI, a "why choose us" section, a barber bio placeholder, a portfolio
gallery of placeholders, a concept merch section, sample testimonial
layout, and a contact section with placeholder business info.

## Structure

Note: the concept folder is still named `001-aces-of-spades` (its original
working name) per the repository's concept-numbering rules — folders are
not renamed after creation. All on-page branding now correctly reads
**Ace Of Fades**.

```
001-aces-of-spades/
├── index.html        # all page sections (single-page site)
├── css/styles.css    # design system + layout + responsive rules
├── js/main.js        # nav, reveal-on-scroll, gallery filter, booking wizard, form validation
├── netlify.toml      # publish = "." — deployable with this folder as Netlify Base Directory
└── README.md
```

No external images are used. All "photography" and gallery tiles are
intentional, branded placeholder cards (icon + label), so there is no risk
of blurry/stretched/pixelated or improperly-sourced imagery. The only
external resource loaded is Google Fonts (Bebas Neue, Inter).

## Concept status markers on the page

- A fixed top ribbon: "RCS Concept Design — Demonstration Only"
- `<meta name="robots" content="noindex, nofollow">` so the concept is not indexed
- "Concept Pricing" / "Sample Price" tags on every service price
- Booking section banner: "Booking and payment integration shown for
  demonstration purposes only. No real appointment will be created."
- Booking confirmation step reiterates no real booking/payment occurred
- "Sample / Concept Testimonial" tag on every review card
- "Business information to be added" on address/phone/hours/Instagram
- "Coming Soon" tags on all merch items
- Footer: "RCS Concept Design — Website concept by Roman Creative Studio"
  and a "Concept / Demonstration" tag

## Production information still required from the owner

- Real shop photography (exterior, interior, barber, haircut portfolio)
- Owner/barber name, biography, experience, specialties
- Confirmed service menu and real pricing
- Real business address, phone number, and hours
- Instagram / social handles
- Google Maps location
- Real customer reviews
- Confirmation of whether merch will actually be sold
- Actual Square Appointments (or other) booking integration, once desired

## Deploying this concept independently

In Netlify, set the site's **Base directory** to
`concepts/001-aces-of-spades` and it will deploy using the `netlify.toml`
in this folder (`publish = "."`). This does not affect any other concept's
deployment.
