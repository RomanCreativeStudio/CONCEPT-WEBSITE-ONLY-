# CONCEPT WEBSITE REPOSITORY RULES

## Purpose
This repository is an archive/library of independent website concepts created by Roman Creative Studio.

## NON-NEGOTIABLE RULE
Every concept website is an independent creation.

NEVER:
- Overwrite an existing concept.
- Delete an existing concept.
- Replace an existing concept with a new design.
- Modify another concept while building a new one.
- Reuse another concept's files in a way that changes the original.
- Put a new concept's files into an existing concept folder.

## NEW CONCEPT RULE
Every new website concept MUST receive its own unique folder inside:

/concepts/

Use numbered folders:

/concepts/001-name/
/concepts/002-name/
/concepts/003-name/

Before creating anything:
1. Inspect /concepts/.
2. Determine the highest existing concept number.
3. Create the next available number.
4. Build the new concept ONLY inside that folder.
5. Do not modify previous concept folders.

## ISOLATION
Each concept should contain everything required for that concept:

- HTML
- CSS
- JavaScript
- Images/assets
- Fonts if locally included
- Components
- Configuration
- README/documentation

A concept should be independently understandable and should not depend on another concept's files unless explicitly instructed.

## DEPLOYMENT CONFIGURATION (REQUIRED FOR EVERY CONCEPT)
Every concept folder MUST include its own `netlify.toml`:

```toml
[build]
  publish = "."
```

This makes the concept independently deployable as its own Netlify site
(Base directory set to that concept's folder) without ever touching the
root `netlify.toml` or any other concept's files. This is not optional —
skipping it is what causes Netlify to 404 on a new concept. See
`DEPLOYMENT.md` at the repo root for the full explanation and the
Netlify dashboard steps to make a concept live.

Do not "fix" a deployment issue by editing the root `netlify.toml` to
point at a different concept — that only ever serves one concept at a
time and breaks whichever one it was previously pointed at. Give the new
concept its own `netlify.toml` and, when it needs a live URL, its own
Netlify site instead.

## VERSIONING
If I ask for a NEW concept, create a NEW folder.

If I ask to IMPROVE an EXISTING concept, modify only the specifically named concept.

If I ask for a completely different design using the same business/industry, treat it as a NEW concept unless I explicitly say to modify the existing one.

## BEFORE EVERY CHANGE
Inspect the repository structure first.

Report:
- Existing concept folders
- New concept folder that will be created
- Files that will be modified

If there is any possibility that an existing concept could be overwritten or altered, STOP and ask for clarification.

## ROMAN CREATIVE STUDIO
Every concept should preserve appropriate Roman Creative Studio attribution/branding when requested by the project instructions.

## FINAL CHECK
Before finishing:
- Confirm no existing concept was deleted.
- Confirm no existing concept was overwritten.
- Confirm the new concept exists in its own folder.
- Confirm the new concept's files are isolated from other concepts.
- Confirm the new concept includes its own `netlify.toml` (see
  DEPLOYMENT CONFIGURATION above).
