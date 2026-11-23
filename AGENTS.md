# Agent Notes

The design system **and** the operational guide for this repo live in **[DESIGN.md](DESIGN.md)**. Read it before editing pages, components, tokens, the weave pipeline, or sync workflow. The most-violated rules are kept here as a short reminder.

## How to work

Finish the current request. An explicit user instruction in this conversation overrides this file and DESIGN.md, except: never edit generated `index.html`, and never swap `--ink` in the dark `:root` block.

Treat action requests as authorization to edit. Do not stop at a plan or an offer to continue. If missing information would materially change the outcome, ask before acting; otherwise proceed and finish the local work. Do not push, publish, or copy into another repo unless explicitly requested.

Delegate independent slices in parallel when that would save time. Keep replies short. Verify only what the change can break (the weave, or the touched essay). Do not add tests that restate the edit.


## Must-know rules

### Single source of truth (`audreyt.org`) & public CC0 mirror

`audreyt/audreyt.org` is the single source of truth for the homepage and public essays; `cyberambassador.tw` 301-redirects to `audreyt.org` (`/` → `/?lang=en`), with [functions/index.ts](functions/index.ts) serving English `<head>` metadata for `/?lang=en`. Pushing to `main` automatically mirrors allowlisted CC0 homepage/essay sources to public `audreyt/audreyt` via [.github/workflows/mirror-public.yml](.github/workflows/mirror-public.yml) and [tools/mirror-public.ts](tools/mirror-public.ts). Never bypass the allowlist or commit media/slides/drafts into the public mirror.

### `--ink` is always-dark

The CSS token `--ink` is a *literal* always-dark surface, not a semantic foreground colour. Never swap it in the `prefers-color-scheme: dark` `:root` block. `.hero`, `.interlude--dark`, and `.closing` use `var(--ink)` as their background and hard-code `color: #fff`; flipping `--ink` to cream renders those sections as white-on-cream.

### `index.html` is generated

Do not edit `index.html` directly. It is woven from `README.md` + `README.zh-TW.md` + `src/` by `bun weave.ts` (auto-runs in the pre-commit hook). Editing the generated artefact will be overwritten on the next commit and will also stale the CSP SHA-256 hashes.

### Essays carry a `header.site` lockup

Every stand-alone essay (e.g. `transparent-horse.html`, `collaborative-immune-system.html`, `good-enough-ancestor.html`) carries an `<header class="site">` block at the top that links back to `/`. New essays must reproduce that pattern; see *DESIGN.md → Components → site-header*.

## Everything else

→ [DESIGN.md](DESIGN.md)
