# Deployment — Concept Website Library

This repo hosts multiple **independent** website concepts under `/concepts/`.
Every concept is static HTML/CSS/JS with no build step. This document
explains how they're deployed to Netlify, why the same "404 on a new
concept" bug kept recurring, and the standard every future concept must
follow so it doesn't happen again.

## Root cause of the recurring 404

Netlify needs to know which folder to serve as the site root (its
"publish directory"). Early fixes for this repo solved it with a single
**root-level `netlify.toml`** hardcoding one `publish` path to one
concept's folder. That approach has a hard ceiling: a root `netlify.toml`
can declare exactly one `publish` directory, so it can only ever serve
**one concept at a time**. Every time a new concept was added, it had no
publish directory of its own — hence 404 — and "fixing" it by repointing
the root config would have silently broken whichever concept was
previously live. Same bug, different concept, every time.

## The fix: one Netlify site per concept, each self-contained

Netlify's supported pattern for a monorepo with multiple independently
deployable projects is:

1. **One Netlify site per concept**, each connected to this same GitHub
   repo.
2. Each site has its **Base directory** (Site settings → Build & deploy →
   Continuous deployment → Build settings) set to that concept's folder,
   e.g. `concepts/002-prime-time-tree-service`.
3. Netlify resolves `netlify.toml` **relative to the Base directory**, so
   each concept folder ships its own `netlify.toml` containing:
   ```toml
   [build]
     publish = "."
   ```
   This makes every concept fully self-contained — its deployment config
   travels with it, in its own folder, and can never collide with any
   other concept's config no matter how many concepts exist in the repo.

This is why every concept folder (starting with 002) includes its own
`netlify.toml`. It is also why `.` is the publish value, not a repeated
copy of the folder's own path — with Base directory set, `.` already
means "this concept's folder."

## Setting up a new Netlify site for a concept (dashboard steps)

For each concept that needs its own live URL:

1. In Netlify, **Add new site → Import an existing project** and connect
   this repository (you can connect it more than once, as separate
   sites).
2. In that site's **Build & deploy → Continuous deployment → Build
   settings**, set:
   - **Base directory:** `concepts/00X-concept-name`
   - **Build command:** *(leave empty — no build step)*
   - **Publish directory:** *(leave empty — the concept's own
     `netlify.toml` supplies `publish = "."`)*
3. Deploy. The concept's own `netlify.toml` takes it from there.
4. Repeat for each additional concept, each as its own Netlify site.

Each site is independent: redeploying, renaming, or reconfiguring one
concept's site has no effect on any other concept's site, and no shared
file needs to be edited to add a new one.

## The root `netlify.toml` fallback

The repo also keeps a **root-level `netlify.toml`**, but its role is now
narrow: it only matters for a Netlify site whose Base directory is left
unset (i.e. building from the repo root). That file can still only point
at one concept at a time — it exists purely as a fallback so a
root-based build doesn't 404 by default, not as the deployment mechanism
for the library as a whole. Prefer the per-concept site + Base directory
pattern above for anything meant to have a real, stable URL.

## Checklist for every new concept (003, 004, …)

When creating a new concept folder, it must include:

- [ ] All of its own HTML/CSS/JS/assets (per `Claude.md`'s isolation
      rule)
- [ ] Its own `netlify.toml` with `publish = "."`, copied from an
      existing concept and left otherwise unchanged
- [ ] A short README noting the concept name/business, consistent with
      other concepts

Then, to make it live: create a new Netlify site per the dashboard steps
above, with Base directory set to that concept's folder. No other file in
the repo needs to change — not the root `netlify.toml`, not any other
concept's files.

## Verifying a concept locally the way Netlify will serve it

Since Netlify just serves static files with directory-style URLs, you can
reproduce the same behavior locally without any Netlify tooling:

```bash
cd concepts/00X-concept-name
python3 -m http.server 8000
# then visit http://localhost:8000/ and click through every route
```

If a route works here (including `/some-page/` resolving to
`some-page/index.html`), it will work on Netlify with Base directory set
to that same folder.
