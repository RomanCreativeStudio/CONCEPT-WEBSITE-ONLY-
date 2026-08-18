# Asset Replacement — Concept 002: Prime Time Tree Service

## Why this concept still uses placeholders, not real Prime Time photos

Before this round of visual updates, the live site at
`primetimetreeservice.com` was reviewed specifically to look for real
photography that could be reused here. That investigation found:

- Three of the service-card images on the live site are served from
  `img1.wsimg.com/isteam/getty/{id}` — these are **Getty Images stock
  photos**, licensed to Prime Time (via GoDaddy's Website Builder) for use
  on that specific site only. Re-hosting Getty-licensed images on a
  different site without a separate license is copyright infringement.
- The hero background and the site's logo are served from a private,
  account-specific GoDaddy asset path (`isteam/ip/{account-id}/...`).
  These aren't publicly licensed for reuse either, and there's no way to
  confirm from the outside whether they're the business's own photography
  or additional uploaded stock — either way, Roman Creative Studio has no
  license to copy them into a separate concept repo.
- None of the live site's imagery is identifiable as an actual photograph
  of a completed Prime Time job. It's decorative stock photography, not
  work-proof photography — so there was no genuine "real work" imagery to
  carry over even setting licensing aside.

Per the project brief's own instruction ("if an image cannot legally or
technically be reused directly, do not bypass restrictions — document it
instead"), **no imagery was downloaded or embedded from the live site.**
This concept continues to use clearly labeled, non-photographic
placeholders (below), which is more honest than silently reusing licensed
stock photography would have been.

This concept uses **no external photography or stock imagery**. Every
visual is either an inline SVG (icons, logo mark, favicon, service-area
diagram) or a CSS gradient "swatch" panel standing in for a photograph.
This keeps the concept fully self-contained (no broken image links, no
licensing questions) but means every photographic placeholder below needs
to be replaced with real Prime Time Tree Service photography before this
concept could be presented as the live site.

**No placeholder is presented as an actual completed job.** Every gallery
tile is labeled "Demo Image," and every before/after slider and gallery
section includes a visible disclaimer stating the visuals are stylized
concept placeholders, not real photographs.

## Placeholders in use and what should replace them

| Location | Placeholder | Replace with |
|---|---|---|
| Homepage hero background (`.hero-photo`) | CSS gradient standing in for a wide tree-canopy/crew photo | A high-quality photo of a real tree removal, trimming job, or the crew at work in Avon Park |
| Homepage "Our Work" gallery (6 tiles) + `/our-work/` gallery (8 tiles) | CSS gradient swatches (`gallery-removal`, `gallery-trim`, `gallery-prune`, `gallery-stump`, `gallery-storm`, `gallery-health`) tagged "Demo Image" | Real photos from completed jobs: tree removal, trimming, pruning, stump removal, storm/emergency cleanup, and a health assessment in progress |
| Homepage & `/our-work/` before/after sliders (3 pairs) | CSS gradient panels labeled "Before"/"After" | Real before/after photo pairs from actual jobs (with customer permission) |
| Each service page's "A Look at the Work" visual | CSS gradient swatch matching that service | A real photo representative of that specific service |
| About page visual panel | CSS gradient placeholder | A photo of the crew, a truck/equipment, or a completed job — whatever best represents the company |
| `favicon.svg` / `og-cover.svg` | Simple original SVG pine-tree mark created for this concept (not the real company logo) | The real Prime Time Tree Service logo, if one exists, in SVG/PNG |
| Header/footer logo mark | Original SVG pine-tree icon created for this concept | The real company logo/wordmark |
| Service-area map graphics (homepage + Service Areas page) | Stylized SVG illustration (dots/rings, not a real map) | Optionally replace with a real map embed or static map image showing the actual service radius |

## Reviews (see also `CONTENT_VERIFICATION.md`)

The homepage "Reviews" section uses three testimonials explicitly labeled
**"Sample / Concept Testimonial"** with a disclaimer that they are
illustrative only. No real customer reviews were available to pull from
the source site (its reviews are loaded by a third-party widget, not
static text). Replace these with real, permission-cleared reviews —
ideally pulled from Google or another verified source — before launch.

## Icons

All icons (phone, WhatsApp, Facebook, service icons, UI chevrons/arrows,
etc.) are original inline SVGs created for this concept. No third-party
icon library or CDN is used, keeping the site dependency-free. These can
be kept as-is or swapped for brand-specific iconography if desired.

## Options once the client approves the project

1. **Best option:** the owner provides real photos of completed jobs,
   the crew, and equipment. This is the only way to get genuine work-proof
   imagery — the live site doesn't have any to begin with.
2. **Faster interim option:** Roman Creative Studio independently
   purchases a properly licensed stock photo set (e.g. a new Getty/Adobe
   Stock/Unsplash-license license obtained directly by RCS, not copied
   from the live site) to replace the CSS placeholders sooner, clearly
   still labeled as stock rather than presented as real completed work.
3. **Not an option:** copying any image currently on
   `primetimetreeservice.com`, including its Getty-sourced service-card
   photos, its hero background, or its logo file — none of those are
   licensed for use outside that specific site.
