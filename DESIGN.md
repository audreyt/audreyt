---
version: alpha
name: Civic Broadsheet
description: Editorial, multilingual long-form site for Audrey Tang's speeches, essays, and testimonies. Cream paper, ink type, sparing gold, set in Spectral + Source Sans 3 with sibling Iansui (zh-TW) and Noto Serif/Sans JP (ja).
colors:
  primary: "#0f1923"
  secondary: "#5a6577"
  tertiary: "#7d6430"
  neutral: "#faf8f5"
  ink: "#0f1923"
  slate: "#5a6577"
  gold: "#7d6430"
  gold-light: "#c9a961"
  teal: "#2a7f8a"
  paper: "#faf8f5"
  warm: "#f4f1ec"
  surface: "#ffffff"
  text: "#2c3e50"
  muted: "#5f6a7d"
  border: "#e0ddd7"
typography:
  display-hero:
    fontFamily: Spectral
    fontSize: 6rem
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: -0.025em
  display:
    fontFamily: Spectral
    fontSize: 5rem
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -0.02em
  headline:
    fontFamily: Spectral
    fontSize: 2.8rem
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: -0.01em
  chapter-title:
    fontFamily: Spectral
    fontSize: 1.6rem
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0em
  subtitle-italic:
    fontFamily: Spectral
    fontSize: 1.55rem
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.01em
  pullquote:
    fontFamily: Spectral
    fontSize: 1.9rem
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: 0em
  lede:
    fontFamily: Spectral
    fontSize: 1.2rem
    fontWeight: 400
    lineHeight: 1.85
  body-lg:
    fontFamily: Spectral
    fontSize: 1.1rem
    fontWeight: 400
    lineHeight: 1.85
  body-md:
    fontFamily: Spectral
    fontSize: 1.05rem
    fontWeight: 400
    lineHeight: 1.7
  name-lockup:
    fontFamily: Spectral
    fontSize: 1.02rem
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.01em
  eyebrow:
    fontFamily: Source Sans 3
    fontSize: 0.75rem
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0.2em
  crumb:
    fontFamily: Source Sans 3
    fontSize: 0.66rem
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0.1em
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  2xl: 80px
  3xl: 120px
  gutter: 24px
  margin-mobile: 24px
  margin-desktop: 80px
  scroll-padding-top: 90px
rounded:
  xs: 3px
  sm: 4px
  full: 9999px
components:
  nav:
    backgroundColor: "#faf8f5"
    textColor: "{colors.text}"
    typography: "{typography.body-md}"
    padding: 16px
  nav-link-hover:
    textColor: "{colors.gold}"
  hero:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    padding: 120px
  hero-label:
    typography: "{typography.eyebrow}"
    textColor: "{colors.gold-light}"
  lang-toggle:
    backgroundColor: "rgba(15,25,35,0.65)"
    textColor: "#ffffff"
    rounded: "{rounded.xs}"
    padding: 6px
  lang-toggle-scrolled:
    backgroundColor: "#faf8f5"
    textColor: "{colors.muted}"
    rounded: "{rounded.xs}"
  site-header:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.text}"
    padding: 18px
  site-header-name:
    typography: "{typography.name-lockup}"
    textColor: "{colors.ink}"
  site-header-crumb:
    typography: "{typography.crumb}"
    textColor: "{colors.muted}"
  chapter-title:
    typography: "{typography.chapter-title}"
    textColor: "{colors.ink}"
  pullquote:
    typography: "{typography.pullquote}"
    textColor: "{colors.ink}"
  interlude-warm:
    backgroundColor: "{colors.warm}"
    textColor: "{colors.text}"
    padding: 88px
  interlude-dark:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    padding: 88px
  closing:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    padding: 100px
  colophon:
    backgroundColor: "{colors.warm}"
    textColor: "{colors.muted}"
    padding: 72px
  link:
    textColor: "{colors.teal}"
  link-hover:
    textColor: "{colors.gold}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
  card-meta:
    textColor: "{colors.slate}"
    typography: "{typography.body-md}"
  skip-link:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: 8px
  divider-hairline:
    backgroundColor: "{colors.border}"
    height: 1px
---

# DESIGN.md — Civic Broadsheet

Both the design system *and* the repo guide for `audreyt.org`, the single source of truth for the homepage and public essays. New essays, new speeches, and new components should land inside the conventions described here. `cyberambassador.tw` no longer serves its own copy: it 301-redirects to `audreyt.org`, and the public CC0 repo `audreyt/audreyt` is a downstream mirror of this one — see *Cross-site Sync*. Stand-alone essays default to zh-TW; the woven index (`index.html`) defaults first-time visitors to en-GB unless `?lang=` or a `zh*` device locale says otherwise — see *Cross-site Sync* for the resolution order.

## Overview

A literary broadsheet that happens to be a website. Long-form testimony and essays sit on cream paper, in a contemporary editorial serif (Spectral), with a single warm-metal accent (gold) used sparingly enough that it still reads as ceremonial. The CJK companion faces — Iansui for zh-TW (with a brush-script Kaiti TC reserved for emphasis) and Noto Serif JP / Noto Sans JP for Japanese — mirror the same gravitas in Mandarin and Japanese, so all three language modes feel like they were typeset by the same editorial hand rather than translated through a templating engine.

The atmosphere is *quiet civic*: generous whitespace, deliberate asymmetry, the occasional always-dark island (`hero`, `interlude--dark`, `closing`) used to mark a turn in argument the way a chapter break does in a printed essay. Animations are present but restrained — staggered `fadeUp` reveals on first paint, a slowly orbiting hero emblem, scroll-triggered `.reveal` for chapter blocks. No bouncing, no parallax theatrics. The work is the work; the chrome stays out of the way.

The site has **no frameworks**, **no bundler**, and a **strict CSP** with SHA-256 hashes for every inline script and style. Page weight and decoding are budgeted carefully (`avif` → `webp` → `jpg` negotiation, two-stage font loading, CSS-only LQIP). Treat that minimalism as a feature: if a change adds a runtime dependency, it almost certainly does not belong here.

## Colors

The palette is rooted in a single warm neutral, a single deep neutral, and one accent. Everything else is a tuned utility tone.

- **Primary / Ink (#0f1923):** The page's voice — headlines, body type, and the *always-dark surface* used by `.hero`, `.interlude--dark`, and `.closing`. Never let dark mode swap this for the cream; those sections hard-code `color: #fff` and depend on this token staying dark.
- **Secondary / Slate (#5a6577):** A cool quiet hue reserved for utility moments where `muted` is too dim and `text` is too warm. Used sparingly.
- **Tertiary / Gold (#7d6430):** The sole interaction colour. Hover for navigation, anchors, and the name lockup. Strong on cream, dignified, never neon.
- **Gold Light (#c9a961):** The companion accent for active states on dark surfaces — selected lang button, `.hero-label`, the `.cc0-mark` border, the dot in `.hero-label`.
- **Teal (#2a7f8a):** Link colour. A blue-green with enough chroma to identify hyperlinks at a glance, faded to ~35% on the underline so the line reads as a hint rather than a stamp.
- **Neutral / Paper (#faf8f5):** Page background. A warm off-white that softens the ink. Pure white is reserved for `surface` (cards) where a hard step up in lightness signals "this is a separate object."
- **Warm (#f4f1ec):** The lifted band — `.bio`, `.interlude--warm`, `.colophon`. One tonal step warmer than paper, enough to register as its own surface without needing borders.
- **Surface (#ffffff):** Card/skip-link surface. The only pure white in the system.
- **Text (#2c3e50):** Body type. Slightly cooler than ink so paragraph copy reads as content, not headline.
- **Muted (#5f6a7d):** Captions, crumbs, colophon copy, secondary metadata.
- **Border (#e0ddd7):** Hairline rules. Warm enough to disappear into paper, dark enough to register when needed.

### Dark mode

The site flips most tokens for `@media (prefers-color-scheme: dark)`, but with **one strict carve-out: `--ink` stays `#0f1923`**. `.hero / .interlude--dark / .closing` use `var(--ink)` as a literal "always-dark surface" name, not a semantic foreground colour, and their text is hard-coded `#fff`. Swapping `--ink` to cream in dark mode renders those sections as white-on-cream and is a regression. See *Do's and Don'ts*.

Dark-mode replacements used by the index template (`src/styles/base.css`):

| Token | Light | Dark |
|:------|:------|:-----|
| paper | `#faf8f5` | `#111820` |
| warm | `#f4f1ec` | `#161e28` |
| surface | `#ffffff` | `#1c2535` |
| heading | `#0f1923` | `#e8e4dc` |
| text | `#2c3e50` | `#b8b4ac` |
| muted | `#5f6a7d` | `#8a96a8` |
| border | `#e0ddd7` | `rgba(255,255,255,0.1)` |
| gold | `#7d6430` | `#c9a961` |
| teal | `#2a7f8a` | `#4bc3d4` |

Stand-alone essay pages (`transparent-horse.html`, `collaborative-immune-system.html`, `good-enough-ancestor.html`) inline an equivalent dark map. **Do not include `--ink` or `--paper-dark-surface` swaps for `.hero / .interlude--dark / .closing`** — they are always-dark by design.

## Typography

Two Latin faces and three CJK faces share the page:

- **Spectral** — the editorial voice. A contemporary serif used for both display *and* body: hero headlines, section titles, pullquotes, chapter titles, name lockup, award years, publication titles, and all long-form reading copy. Variable weights 300 / 400 / 500 / 600 / 700; italic at 400 / 500 / 600 / 700. Used at sizes from 1.02 rem (name lockup) up to a hero clamp ceiling of 6 rem. The page reads as typography on paper because the body is the same family as the display, not a competing sans.
- **Source Sans 3** — the UI furniture. A humanist sans, weights 400 / 500 / 600, used only for small tracked-uppercase chrome: navigation links, eyebrow labels (`.hero-label`, `.section-label`), breadcrumbs, lang toggle, work/dialogue/essay metadata. Never used for long-form body copy — its job is to recede so the serif carries the page.
- **Iansui** — Mandarin display and body counterpart. `--serif-cjk: 'Iansui', 'PingFang TC', 'Songti TC', Georgia, serif`; `--cjk: 'Iansui', 'PingFang TC', 'Microsoft JhengHei', 'Noto Sans TC', sans-serif`. Paired with Spectral at the same heading sizes so zh-TW mode looks typeset, not transliterated. The index preloads a critical-glyph subset (`iansui-critical.woff2`) and loads the rest (`iansui-index.woff2`) after first paint.
- **Kaiti TC** (`'Kaiti TC', 'DFKai-SB', 'BiauKai', 'STKaiti'`) — a brush-script cursive reserved for `<em>` and `<blockquote>` in zh-TW mode. Substitutes for Latin italic emphasis, which Mandarin does not idiomatically take.
- **Noto Serif JP / Noto Sans JP** — Japanese counterparts. Used on `collaborative-immune-system.html` and any other page that ships a ja mode. Bold (700) substitutes for italic emphasis.
- The **reprint idiom** (`humanist-review.html`, see *Reprint Idiom*) carries its own stack — Noto Serif TC 400–900 for display and body, Spectral as Latin companion, Red Hat Mono for labels — because the host publication's identity leads there.

### Two-stage font loading (index only)

The woven `index.html` ships fonts in two waves to eliminate FOIT/FOUT on the nav-logo. Fonts are self-hosted from `/fonts/*.woff2` (not base64-inlined); the CSP pins `font-src 'self'`:

1. **Stage 1 (in `<head>`):** `<link rel="preload">` for `spectral-700.woff2` (the nav-logo weight) and `iansui-critical.woff2` (a critical-glyph Iansui subset covering the CJK characters in the hero/logo). A Stage-1 `@font-face` declares Spectral 700 with `font-display: block`; the Iansui `@font-face` rules (in `src/styles/iansui.css`, with `unicode-range` splits) are inlined via `{{style:iansui}}`.
2. **Stage 2 (after `<nav>`):** `src/styles/fonts-stage2.css` declares the remaining `@font-face` rules — full Spectral (300 / 400 500 / 600), Source Sans 3 (400 600), and the Iansui rest-glyph subset (`iansui-index.woff2`, loaded by `src/scripts/fonts-load.js`). Spectral italic (400 500 / 600 700) is declared later in `components.css`. All reference `/fonts/*.woff2` URLs. Same families/weights as Stage 1, so the hand-off is invisible.

Stand-alone essay pages load Spectral + Source Sans 3 + Iansui from Google Fonts (`<link>` to fonts.googleapis.com — `family=Spectral:ital,wght@…&family=Source+Sans+3:wght@…&family=Iansui`). The ja-mode essay also loads Noto Serif JP / Noto Sans JP. Acceptable because those pages are visited from links rather than referenced as a brand-anchored homepage.

### Typography levels

| Token | Usage |
|:------|:------|
| `display-hero` | Stand-alone essay hero (`<header class="hero"> h1`). Clamp ceiling 6 rem. |
| `display` | Index hero. Clamp ceiling 5 rem. |
| `headline` | `section h2`. |
| `chapter-title` | Essay `.chapter-title`. |
| `subtitle-italic` | `.hero-subtitle` on essays and index. |
| `pullquote` | `.interlude blockquote`, `.chapter-body blockquote`. |
| `lede` | `.hero-lede` on essays. |
| `body-lg` | Essay `.chapter-body p` (1.1rem / 1.85). |
| `body-md` | Index `.section p` and default body (1.05rem / 1.7). |
| `name-lockup` | `header.site .name`. |
| `eyebrow` | `.hero-label`, `.section-label`. Always `text-transform: uppercase`, ~0.2em tracking, paired with `gold` or `gold-light`. |
| `crumb` | `header.site .crumbs`. Smaller, tighter tracking than `eyebrow`. |

Font sizes are tokenised in `rem` for clarity, but in CSS they are wrapped in `clamp(min, viewport, max)` so the display sizes scale fluidly. The `rem` value in the YAML is the **upper bound (max)** of that clamp.

### CJK overrides per language

The stand-alone essay pages contain blocks of the form `html:has(#lang-zh:checked) .hero h1 { font-family: var(--serif-cjk); ... }`. When you add a new typography rule, give it the matching `:has(#lang-zh:checked)` and `:has(#lang-ja:checked)` overrides; otherwise zh-TW and ja modes will fall back to the Latin face's CJK fallback (usable but not typeset).

## Layout

A single fluid column, breakpointed at 1024 / 768 / 480 px, with max-widths chosen for the *kind* of content rather than a universal grid:

- **1200 px** — `.nav-content`, `.section` (index hero, sectioned home page). The widest container.
- **860 px** — `.chapter`, `header.site`. The reading lane of essays. Matches the breadcrumb lockup so navigation aligns with prose.
- **800 px** — `.section-narrow`, `.interlude blockquote`.
- **680 px** — `.chapter-body`, `.divider`, `.closing .chapter-body`. The body text lane.
- **640 px** — `.hero-lede`. Slightly narrower than body so the opening paragraph centers visually under the hero h1.
- **620 px** — `.hero-content` (index). Asymmetric: hero portrait occupies the right 65%, content the left 620 px.

### Section padding scale

Stand-alone essays use clamp-based padding throughout (no per-breakpoint overrides for most spacing). Index uses explicit breakpoints because the nav must compress at 1024 / 768.

| Scale | Use |
|:------|:----|
| `xs: 4px` | Micro-rhythm (hero-label dot spacing, cc0-mark internal). |
| `sm: 8px` | Inline gap, lang toggle internal padding (~6–10px). |
| `md: 16px` | Default paragraph margin, gallery gap. |
| `lg: 24px` | Mobile gutter; `header.site` mobile padding. |
| `xl: 48px` | Standard horizontal page padding; `.chapter` padding. |
| `2xl: 80px` | Desktop horizontal page padding; `.nav-content`, `.section`. |
| `3xl: 120px` | Hero vertical breathing room. |

Mobile breakpoints collapse the desktop scale: nav and section paddings drop from 80 → 48 → 24 px at 1024 / 768.

## Elevation & Depth

The system is **predominantly flat**. Depth comes from tonal layering, not shadow:

- `paper` (background) → `warm` (`.bio`, `.colophon`, `.interlude--warm`) → `surface` (cards) is the tonal ladder.
- The always-dark island (`ink` background) is the strongest "depth" signal — a section that is structurally below paper but ceremonially above.

Real shadows are reserved for **state changes only**:

- `nav.scrolled` — `box-shadow: 0 2px 16px rgba(0,0,0,0.06)` (hairline lift on scroll).
- `.nav-links.open` (mobile dropdown) — `box-shadow: 0 8px 24px rgba(0,0,0,0.08)`.
- `.lightbox` (gallery zoom) — heavier modal shadow.
- Dark-mode `.image-illustration img` — `box-shadow: 0 10px 30px rgba(0,0,0,0.35)`.

If a new component "needs a shadow," prefer adding a hairline border in `--border` or tonal step in `--warm` first.

## Shapes

Architectural sharpness throughout. Corner radii are deliberately minimal so the page reads as typography on paper rather than as a UI:

- `xs: 3px` — `.lang-toggle`, `.cc0-mark`, hero `.lang-btn`.
- `sm: 4px` — `.skip-link`, `.lang-toggle` (essays), `.image-illustration img`.
- `full: 9999px` — none used.

Hero portraits, illustration tiles, video posters, and gallery figures are all sharp-cornered. Do not introduce pill shapes or rounded buttons without strong justification.

## Components

Document each by its purpose and the tokens it draws on. New components should compose existing tokens before introducing literal values.

### `nav` (index only)

Fixed top bar. `backdrop-filter: blur(16px)` over `--nav-bg` (paper at 96% alpha). Gains a hairline `border-bottom` and a soft shadow on scroll (`nav.scrolled`). Logo is `name-lockup` weight (700 subset). Links use `body-md`; hover is `gold`.

### `hero` (always-dark)

`background: var(--ink)`, `color: #fff`, `min-height: 100svh`. Composed of:

- `.hero-label` — `eyebrow`, colour `gold-light`.
- `h1` — `display-hero` (essays) or `display` (index).
- `.hero-subtitle` — `subtitle-italic`, colour `rgba(255,255,255,0.6)`.
- `.hero-lede` — `lede`, colour `rgba(255,255,255,0.72)`.
- Decorative: `.hero-year` (huge clamp-sized gold-tinted year, ~3.5% opacity, bottom-right), `.hero-emblem` or `.hero-crystal` (SVG line drawing with a slowly orbiting child ring), `.hero-portrait` (index only, 65% right column).
- Reveal sequence: `fadeUp` animation with staggered `animation-delay` (0.3 → 0.5 → 0.7 → 0.95 s). The `.hero-emblem`/`.hero-crystal` drifts in later (`driftIn` keyframe at 1.6 s).

### `lang-toggle`

Two variants depending on page:

- **Two-language essays (`transparent-horse`, `good-enough-ancestor`):** single `<label>` linked to a hidden `<input type="checkbox" id="lang-zh">`. The label shows `華文` or `EN` depending on which language is active.
- **Three-language essays (`collaborative-immune-system`):** three `<label>`s linked to a hidden `<input type="radio" name="lang">` triad (`lang-en`, `lang-zh`, `lang-ja`).

Both variants are positioned `fixed; top: 24px; right: 24px;`, render against the hero on the dark background, and switch to a `scrolled` palette via JS once the user moves past the hero (`.lang-toggle.scrolled` swaps to paper background, muted text, with the same active highlighting in `gold`).

### `site-header` (essays)

Top-of-page breadcrumb lockup, links back to `/`. Pattern:

```html
<header class="site">
  <a class="name" href="/">Audrey&nbsp;Tang <span class="cjk">唐鳳</span></a>
  <div class="crumbs">
    <span>Essay Title</span>
    <span class="cjk-tag">
      <span lang="en-GB">Testimony</span>
      <span lang="zh-TW">證詞</span>
      <span lang="ja">証言</span>     <!-- omit if essay is bilingual -->
    </span>
  </div>
</header>
```

CSS in each essay file under `/* ── SITE HEADER (links back to homepage, matching pi.audreyt.org / audreyt.box) ── */`. The `name` uses `name-lockup` typography, the `crumbs` use `crumb`. The header is `max-width: 860px` to align with `.chapter`. It is hidden in print and given a tighter mobile padding at the 768 px breakpoint.

### `chapter`, `chapter-head`, `chapter-body`

Essay narrative block. `.chapter` is 860 px max, padded by `xl`. `.chapter-head` carries the `chapter-num` (large script numeral in serif 300 weight) and `chapter-title` (semibold serif). `.chapter-body` is 680 px max, body type at `body-lg`.

`em` inside `.chapter-body` is **italic in en/ja, brush-script in zh-TW** (`font-family: var(--cursive); font-style: normal`). Blockquotes follow the same substitution.

### `pullquote` / `interlude`

`.interlude` is a full-bleed band between chapters, padded `88px lg`. Two variants:

- `.interlude--warm` — `warm` background, hairline borders top and bottom. For reflective beats inside the narrative.
- `.interlude--dark` — `ink` background, white text. For tonal-shift moments. **Treats `--ink` as always-dark; see *Do's and Don'ts*.**

The blockquote inside is `pullquote` typography, italic in Latin, Kaiti in zh-TW, bold in ja.

### `closing`

The final dark island at the end of each essay. `ink` background, white text, `100px lg` padding. Often paired with `.closing-final` (a centred italic sign-off in `pullquote` typography).

### `colophon`

Page-foot metadata block. `warm` background, `muted` text, `eyebrow` `cc0-mark` (gold border, uppercase). Carries the licence statement and the publication date.

### `card` (index)

Used by `.award-card`, `.case-study`, `.work-item`, `.featured-outlet`. All flat: `surface` or `warm` background, hairline `border`, minimal padding, hover lifts colour or border to `gold` rather than introducing shadow.

### `link`

`color: teal; text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 3px; text-decoration-color: color-mix(in srgb, currentColor 35%, transparent);` Hover transitions colour to `gold` over 0.2s.

## Reprint Idiom (humanist-review.html)

`humanist-review.html` introduces a second, deliberately separate page idiom: the **magazine reprint** — a single-language zh-TW translation of a piece published elsewhere, where the host publication's identity (not Civic Broadsheet's) leads the design. It is fully self-contained and lives **outside** the `essay:base` weave: no sentinel comments, its own tokens, its own chrome. To build the next reprint, copy `humanist-review.html` as the skeleton — this section is the map; the file is the template.

### Publication-specific (do not port into Broadsheet essays)

- Palette: coral / peach / plum on warm paper (`--coral`, `--peach`, `--plum`, `--cream`, `--shell`) — The Humanist Review's identity, not ours.
- Type: justfont 蘭陽明體 (Light/Bold) for body/emphasis, 蘭陽黑體 (Bold/Heavy) for display and headings, system monospace for labels.
- The plum always-dark closing band and the vertical-rl finale with Kaiti signature.
- `em` rendered as 著重號 text-emphasis dots — in the reprint's coral. Broadsheet essays choose per page between Kaiti substitution (`good-enough-ancestor`, `collaborative-immune-system`) and gold 著重號 (`transparent-horse`); pick ONE per page, never both.

### Reader aids (now standard on Broadsheet essays)

Originally reprint chrome; per Audrey's 2026-07-21 steer, the reader-aid set is now ported into every Broadsheet essay in the house skin (gold/ink tokens, Source Sans 3 labels). The per-essay `<script>` holds a `SECS` array (`[id, numeral, EN title, zh title(, ja title)]`); the rail and readbar key off it, and the lang-change handler calls `renderLoc()` so titles follow the toggle. All JS-gated and no-JS safe; everything below is print-hidden.

- **rail** — fixed left scrollspy dots with numeral labels (≥1180 px only); every chapter `<section>` carries an `id`.
- **readbar** — floating bottom pill: numeral chip + language-following section title, tabular-nums read %, copy-link (anchors to the current section). Appears past the hero.
- **totop** — round back-to-top button, honours reduced motion.
- **legible contrast** — light `--text` `#2a3644`; dark `--text` `#c9c4bb`, `--muted` `#96a1b2`; `hero-lede` 0.8 / closing body 0.85 / colophon 0.55 white alphas.
- **zh serif body** — zh mode swaps `--serif`/`--serif-cjk`/`--cjk` to `'Noto Serif TC', 'Songti TC', …` (the `--serif` override is REQUIRED — Han glyphs fall through the body's `--serif` before ever reaching `--cjk`), 700 headings, body 1.1rem/2.05 at 0.035em.
- **author block** — signature SVG (`assets/humanist-review-audrey-tang-signature.svg`) linked to `/`, warm band, bilingual/trilingual bio, dark-mode `filter: invert(0.88) sepia(0.14)`; `reveal`-gated before the colophon.
- **favicon** — every essay carries the same three `<link rel="icon">`/`apple-touch-icon` lines as the index and the reprint.
- **divider-mark orbit** — the tiny orrery dot between chapters rotates (36 s linear, `@media (prefers-reduced-motion: no-preference)`); lives in `essay.css` baseline.
- **living hero SVG** — each essay's hero decoration gets a slow breathe + staggered glint set, strictly motion-opt-in (transparent-horse's crystal is the reference).

Still reprint-only (not ported): TOC grid, three-mode theme switcher (Broadsheet stays media-query dark), plink/`:target` flash, ghost numerals, JSON-LD `translationOfWork`.

### Ported back into the Broadsheet: CJK typesetting

The reprint's CJK typesetting craft is idiom-independent and is now part of the shared baseline, not per-essay CSS. It lives in `src/styles/essay.css` under `/* ── CJK TYPESETTING (zh-TW / ja modes) ── */` and is inlined into every essay by pre-commit Phase 3 — new essays inherit it automatically:

- `hanging-punctuation: first allow-end last` on the `:has(#lang-zh:checked)` / `:has(#lang-ja:checked)` root (Safari-only for now).
- `text-spacing-trim: trim-start` on `body` (Chromium 123+).
- `.chapter-body` / `.hero-lede`: `text-align: justify; text-justify: inter-ideograph; line-break: strict`, with `letter-spacing: 0.03em` (zh-TW) / `0.02em` (ja).

The selectors are inert on pages without the matching lang input, and every declaration is a progressive enhancement — unsupporting browsers render exactly as before. The index carries the same treatment in `src/styles/base.css` scoped to its long-prose lanes (`.bio-text`, `.section-narrow p`). Do not re-declare these rules in a per-essay block; the baseline owns them.

### Second reprint: `noema-pace.html` (正體 / 简体 / 日本語)

Landemore & Tang, *Noema*, 2026-09-23. Same skeleton, own identity: forest / amber / vermilion on stone paper, always-dark forest closing band, and a masthead plate generated by `tools/build-noema-pace-art.mjs` (a stag of exactly 1,000 dots, the assembly's size, dealt into three cohorts that CSS dims in turn). The script rewrites the `<!-- art:stag -->` / `<!-- art:seats -->` blocks in place; `tools/build-og-noema-pace.mjs` lifts the plate into `og-noema-pace.jpg`.

- **Version switch:** every authored string ships three times, `lang="zh-Hant-TW"`, `lang="zh-Hans-CN"` and `lang="ja"`; `html.hans` / `html.ja` hide the other sets with `display: none`, so hidden versions are neither read aloud nor printed. The head script resolves `?lang=` → `localStorage['zh-script']` (`hant` / `hans` / `ja`) → `navigator.languages`: 日本語 when the device's first ja/zh tag is Japanese; 简体 only when the device lists zh / zh-CN / zh-Hans (or zh-SG / zh-MY) and no Traditional tag (zh-TW / zh-Hant / zh-HK / zh-MO); everyone else reads 正體. Labels read 正體 / 简体 / 日本語; on phones the header tightens and may drop the crumbs a row rather than overflow.
- **Fonts per version:** justfont 蘭陽 has no Simplified glyphs, so the kit loads only when 正體 is shown; 简体 uses system SC stacks (Songti SC / PingFang SC, falling back to YaHei rather than SimSun). 日本語 uses system Mincho for body (Hiragino Mincho / Yu Mincho / Noto Serif JP) and Gothic for display (Hiragino Sans / Yu Gothic / Noto Sans JP), Klee for the signature. The jf kit requests glyphs for the textContent of every element whose computed face is a jf alias, hidden or not, so hidden 日本語 is forced to generic `serif`: the long blocks (pulls, finale, bios, colophon) stay out of the 正體 request, while the short spans inside jf-faced heads (h1, dek, TOC, h2, caption, author names) still ride along, about +16 KB of jf woff (measured 2026-09-24). Moving jf onto the 正體 spans would drop that, but the parents' system-font strut then grows 正體 line boxes, so it was not done. Self-hosted Spectral carries Latin only, via `unicode-range` that leaves CJK punctuation (“” —— ·) to the CJK face.
- **日本語 typesetting:** translated from the English original, paragraphing mirrors the Chinese. Section numerals are 大字 (壱 弐 参 肆 伍 陸 漆 捌 玖 拾). `line-break: strict` and lining figures throughout; one-line heads take `palt`; the h1 breaks at `<wbr>` under `keep-all`, and the dek, pull quotes and colophon use `word-break: auto-phrase`. No manual spaces between kana/kanji and Latin — `text-autospace` supplies the 和欧間. The finale's `——` sits in `.dash` so letter-spacing doesn't split the vertical rule.
- The vertical finale puts the signature at the lower left, after the text (落款 position).

### If reprints multiply

At n = 2 (`humanist-review`, `noema-pace`) the pages share reader-aid chrome but diverge in tokens, fonts and script handling, so extraction is deferred. If a third reprint lands, extract the shared chrome into `src/styles/reprint.css` with its own sentinel pair (`/* reprint:base */ … /* /reprint:base */`) and teach pre-commit Phase 3 the second sentinel — the same mechanism as `essay.css`, no new machinery.
### `orrery` — the live instrument (index)

Three mounts share one hand-written WebGL2 point-sprite renderer, `src/scripts/orrery-gl.js` (no library, no bundler — the geometry, the 4×4 maths, and both shaders are in the file):

| Mount | Attribute | Register |
|:------|:----------|:---------|
| Hero | `data-orrery="hero"` on `.orrery--hero` | light on ink — **additive** blend, brass ring + steel dust |
| 6-Pack of Care dial | `data-orrery="care"` on `.care-map-stage` (inside `.care-map-dial`) | ink on paper — **premultiplied over**, the cycle turning |
| Footer | `data-orrery="footer"` on `.orrery--footer` | the hero instrument at ¾ density, as a closing bookend |

**Every particle is one orbit.** A single interleaved `STATIC_DRAW` buffer carries `(radius, θ₀, spin, pulse-gain)`, the two basis vectors of the particle's plane, an RGB, `(size, alpha, seed, flare)`, and a group index. The vertex shader integrates the orbit, so a frame is one `drawArrays` and the CPU only touches uniforms. ~4 300 points (hero), ~3 800 (care), ~3 200 (footer).

**Design decisions worth keeping:**

- The civic great circle stays **flat and circular** — it is the favicon mark, and an ellipse would break the brand read. Depth comes from the two armillary bands and the tilted AI orbit, whose planet genuinely passes behind the civic plane once every 48 s.
- **The civic ring is inscribed to the left edge of the frame: `R === cx === 410`.** This is load-bearing geometry, not a look. The hero lockup lives in a *fixed* 80 px gutter, but the orrery is `slice`-scaled, so as the window widens the ring grows while the type does not — at the original `R = 362` the left arc swung up through "CYBER AMBASSADOR" at every width (measured: it needed 371 at 1280 px, rising to 383 at 3440 px, asymptotic to `cx`). With `R = cx` the arc's centre line lands on viewBox `x = 0`, so it can never enter the gutter, and clearance *grows* with width (40 px at 1280, 65 px at 3440). `R` lives in `tools/build-orrery-hero.mjs` (every other radius there is the original hand-tuned drawing scaled by `K = R/362`) and is mirrored by `unit` in `heroSpec`. **Change one and you must change the other**, then re-run `bun tools/build-orrery-hero.mjs`, which nothing else invokes.
- Type still carries its own veil. The AI orbit and the dust shell legitimately pass behind the lockup, so `.hero-content` defines `--hero-veil` / `--hero-veil-soft` (both derived from `--ink`) and every lockup line takes a soft `text-shadow` from them. Invisible against plain ink; it simply lets anything crossing read as *behind* the type. Print strips `text-shadow` wholesale, so it costs nothing there.
- The crack (open upper-right, −68°…−22°, "that's how the light gets in") is baked at build time: particles inside it are never emitted, and their edges are alpha-feathered.
- `u_flow` is a travelling light. Ring particles carry a pulse gain; the shader brightens them by `exp(-Δθ · u_tail)` behind the head. Group **7** takes its angle from `u_flow` instead of its own clock, so the care comet's head is a real bead on the ring rather than a gradient.
- The care dial's four arcs stay **registered with their chips** — this is a diagram before it is a picture. Only the tilt (≈0) and a whisper of pointer parallax give it dimension.
- The diagram narrates itself. `draw()` reports which arc the head has entered (`onArc`); JS toggles `.is-lit` on that pack's chip and its card index. Tint only — no shadow, no movement — because the loop repeats every few seconds; suppressed entirely under reduced motion. Hovering or focusing a chip (or its card) parks the head on that quadrant, blooms its arc and dims the rest; `#care-pack-N` in the URL pins the same state.
- Colour is never hard-coded. `hue()` resolves any CSS expression (`var()`, `color-mix()`) against the mount through a probe element, so token edits and scheme flips carry through; `prefers-color-scheme` changes rebuild the buffer in place.

Tokens live in `orrery.css`'s `:root`: `--orrery-line` / `--orrery-bright` for the instrument, `--care-p1`…`--care-p6` for the six packs, and `--care-spark` — the colour the travelling light drives toward, written as one `color-mix(in srgb, var(--heading) 55%, var(--gold))` so it is dense ink on paper and warm near-white on ink without a media query. `--care-p2` is deliberately *not* bare `--gold-light`: pale gold cannot hold a stroke on cream, so it is pulled 30% toward `--gold`.

**Projection is derived from the SVG it replaces.** `layout()` re-runs the same `viewBox` + `preserveAspectRatio` (`slice` / `meet`) arithmetic, so world radius 1.0 lands exactly on the SVG's ring radius. That is why the hero's `AI · IN · THE · LOOP · OF · HUMANITY` arc-set caption still aligns, and why responsive transforms must be applied to `.orrery-svg` **and** `.orrery-gl` together (see the 768 px and 1024 px blocks in `orrery.css`).

**Fallback contract.** The SVG under each mount is the source of truth. JS adds `.is-live` *only after a context is acquired*; `@media screen` then retires the strata the GPU took over (`.o-civic`, `.o-graticule`, `.o-boundary`, `.o-ai`, `.o-centre`; `.care-map-arc`, `.care-map-field`, `.care-map-centre`). No JS, no WebGL2, print, or a lost context → the engraving comes straight back. Context loss is **not** recovered: GL objects are gone, so the instrument retires for good rather than leaving a blank canvas.

**Motion budget.** `prefers-reduced-motion: reduce` draws exactly one still frame and never starts a rAF (resize and scheme changes redraw that frame). `IntersectionObserver` skips off-screen instruments; `visibilitychange` stops the loop. DPR capped at 2. `gl_PointSize` is clamped to `ALIASED_POINT_SIZE_RANGE` with energy compensation, so halos do not silently thin out on drivers that cap at 63 px.

### `motes` — the air of the dark islands (index)

`src/scripts/motes.js` brings the screening room's particle idiom home. It is Canvas 2D and dependency-free, and uses the same glow sprites on the same light ramp as the screening room at [audreyt.box](https://audreyt.box/): sea teal → steel → cream → gold → ember → rose, each sprite a soft disc with a white-hot core. Mounts declare themselves:

| Mount | Attribute | What it draws |
|:------|:----------|:--------------|
| Hero, press band, footer | `data-motes="air"` | Dust drifting in the dark. Nearer motes are larger, brighter, and slide a little against the scroll. |
| Film band | `data-motes="beam"` | The same dust, lit only where it crosses the projector's cone (`.film::before`) on its way to the poster. |
| Pullquote | `data-motes="geo"` | The geothermal interlude (below). |

**The geothermal interlude.**
- "The crashing plates turned into positive energy for renewal" is drawn literally. Two plates of luminous strata creep towards a seam. Squeezed there, their layers fold up into a ridge (as the Central Range was raised where two plates meet under Taiwan) and warm from steel to gold.
- At the crest the pressure leaves as embers, which cool to cream as they climb towards the quote. A particle that reaches the seam is reborn at the outer edge.
- The energy (ember rate, creep) peaks as the band crosses the middle of the window.
- The band is always dark and runs straight into the press band, so the logos sit on bedrock. The divider arc that used to precede it is gone.

**Contract.**
- The canvas is inserted only once it has a context, and the mount then gains `.is-live`.
- Only the geo mount retires anything: `.pullquote.is-live .people-arc` (screen only). With no JS, no canvas or in print, the people-arc stands in, recoloured gold for ink.
- Canvas at z 1, content at z 2.
- Each mount draws only while on screen and the tab is visible, at ~30 fps. Reduced motion gets one still frame.
- DPR is capped at 2, and counts drop by ~40% at ≤ 768 px.

**The film band is a door, not a player.** The homepage no longer embeds the trailer. The poster sits on a screen under the projector beam, and the whole preview (screen plus the solid gold "Enter the screening room" call to action) is one link to [audreyt.box](https://audreyt.box/), where the film plays. The screening room keeps its own domain so that `cyberambassador.tw` links to the same place. The nav carries a `Film · 影片` link there too, marked with a single glowing mote (`.nav-film::before`). Both links carry `data-box-link`, and `image-upgrade.js` appends `?lang=en|zh` from the current toggle, so the room opens in the reader's language.

## Do's and Don'ts

The non-negotiable rules. Most originate from past incidents.

- **Do** treat `--ink` as a literal "always-dark surface" token. **Never** swap it in the dark-mode `:root` block; `.hero / .interlude--dark / .closing` use it as a background and depend on it staying dark. (Regression history: 2026-05 white-on-white hero.)
- **Do** add the `header.site` lockup to every new essay page (see *Components → site-header*). It is the only way a reader gets back to `/` on stand-alone pages.
- **Do** add new inline `<script>` and `<style>` blocks via the weave pipeline (`bun weave.ts`) so their SHA-256 hashes are recomputed in the CSP `<meta>`. **Don't** edit `index.html` directly — it is a generated artefact, and your hand edits will be overwritten.
- **Do** use the `<noscript><img …></noscript>` + upgrade-script pattern for every new image. The JPG inside `<noscript>` is the single source of truth; AVIF / WebP are decoded probes-then-upgrades. **Don't** ship multiple `<source>` markup tags or `loading="lazy"` polyfills.
- **Do** keep new CSS values inside the existing token vocabulary (`var(--ink)`, `var(--gold)`, the typography clamps already used). **Don't** introduce a literal hex or unique font stack without first checking whether an existing token covers the intent.
- **Do** localise new strings into all three modes (en-GB, zh-TW, and ja if the page is trilingual). Use `<span lang="en-GB">…</span>` / `<span lang="zh-TW">…</span>` / `<span lang="ja">…</span>` so the existing CSS `:has(#lang-…:checked)` toggle mechanics show/hide automatically.
- **Don't** introduce a JavaScript framework, a bundler, a CSS preprocessor, or a runtime CDN. The site is hand-authored on purpose.
- **Don't** edit or commit in the `audreyt/audreyt` mirror checkout (`~/w/cyberambassador.tw`). Edit here and push; the mirror workflow carries allowlisted files across. See *Cross-site Sync* below.
- **Don't** add rounded corners larger than 4 px without a strong, design-justified reason. The system is intentionally sharp-cornered.
- **Don't** add box-shadows outside the state-change list (`nav.scrolled`, `.nav-links.open`, `.lightbox`, dark-mode illustration). Reach for `--warm` tonal lift or a `--border` hairline first.
- **Do** gate every progressive-enhancement layer behind a class the enhancement itself adds (`.is-live` for the WebGL orreries), and scope the "hide the fallback" rules to `@media screen`. **Don't** hide an SVG on the assumption that a canvas will paint — print, no-JS, no-WebGL and lost contexts all have to land on the engraving.
- **Don't** put a `style="…"` attribute in the template. The CSP hashes `<style>` *elements* only; an inline style attribute needs `'unsafe-hashes'` and is silently dropped. Give the element a class (see `.o-symbols`).

---

# Repo Guide

Everything below this line is the operational guide. It is preserved by the DESIGN.md linter as unknown sections.

## Architecture

```
README.md, README.zh-TW.md       ← content source of truth (en-GB / zh-TW) for the woven homepage,
                                   delimited by <!-- section:X --> markers
src/
├── index.template.html           ← skeleton with {{content:X}}, {{style:X}}, {{script:X}},
│                                   {{svg:X}}, {{json-ld:X}} + Iansui placeholder markers
├── thumbs.json                   ← dialogue thumbnail metadata
├── svg/                          ← inline SVG markup
├── fonts/                        ← base64-encoded WOFF2 source copies (.woff2.b64) + iansui-index.meta.json
├── styles/
│   ├── base.css                  ← reset, tokens, LQIP, nav, Stage 1 Spectral
│   ├── iansui.css                ← Iansui @font-face ({{iansui-*}} placeholders)
│   ├── fonts-stage2.css          ← Spectral + Source Sans 3 → /fonts/
│   ├── components.css            ← index components, print, italic faces
│   ├── orrery.css                ← orrery + care-map + loop-grammar; .is-live cutover
│   ├── essay.css                 ← essay baseline (pre-commit Phase 3)
│   └── noscript-reveal.css
└── scripts/
    ├── lang-detect.js            ← language detection (minified, runs in <head>)
    ├── fonts-load.js             ← preload Iansui rest
    ├── image-probe.js            ← AVIF/WebP decode probe
    ├── image-upgrade.js          ← noscript → real <img> upgrade, video poster, lang toggle
    ├── orrery-gl.js              ← WebGL2 point-sprite orrery (hero / care / footer)
    ├── motes.js                  ← Canvas 2D glow dust (hero / film beam / press / footer) + geothermal plates (pullquote)
    └── structured-data.json      ← JSON-LD (schema.org Person)
fonts/                            ← self-hosted WOFF2 served at /fonts/*.woff2 (Spectral, Source Sans 3, Iansui)
tools/                            ← build-fonts, build-iansui, glyph-harvest, iansui-format/manifest, build-poetry, build-image-variants
index.html                        ← GENERATED. Do not edit by hand.
collaborative-immune-system.html  ← stand-alone essay (en/zh/ja), single-file
good-enough-ancestor.html         ← stand-alone essay (en/zh), single-file
humanist-review.html              ← stand-alone reprint (zh-TW), reprint idiom — outside essay:base weave
noema-pace.html                   ← stand-alone reprint (正體 / 简体 / 日本語 switch), reprint idiom — outside essay:base weave
transparent-horse.html            ← stand-alone essay (en/zh), single-file
pi-ds4.html                       ← stand-alone redirect → pi.audreyt.org
weave.ts                          ← homepage build script
pre-commit.ts                     ← LQIP + weave pipeline (symlinked to .git/hooks/pre-commit)
dev.ts                            ← local preview server: watches src/+READMEs, runs weave.ts to rebuild index.html on change (same write as `bun weave.ts`); reload-script injection is response-only, never written to disk
```

The **index** is woven from `README.md` + `src/`; the **essays** are single-file HTML documents that are hand-edited directly. The two architectures coexist deliberately — essays are reading documents that benefit from being one self-contained `.html` per piece (easy to mirror, archive, port). The pre-commit hook does inline `src/styles/essay.css` into each essay (between `essay:base` sentinel comments) so the shared color/typography/header baseline lives in one source-of-truth file, but the deployed essay is still a single self-contained HTML.

## Build Pipeline

```bash
bun weave.ts              # assemble index.html (template + content + CSP hashes)
bun pre-commit.ts --force # full pipeline: LQIP + weave
bun dev.ts                # local preview: watch src/ + READMEs, rebuild + live-reload on :4321
vp dev                    # also fine: vite.config.ts gives Vite's dev client a CSP nonce (dev only), so the hash-only CSP stays strict
```

The pre-commit hook (`pre-commit.ts`, symlinked from `.git/hooks/pre-commit`) runs automatically:

1. **Phase 1 — LQIP**: recomputes `--lqip` values in `src/styles/base.css` for any changed image (one integer per image, encoding a 3×2 luminance grid + oklab base colour, unpacked by CSS `mod()`/`pow()` into six composited radial gradients — zero network requests).
2. **Phase 2 — Weave**: runs `bun weave.ts` to assemble `index.html`. Triggered by changes to `src/`, `weave.ts`, `README.md`, or `README.zh-TW.md`. Recomputes every inline `<script>` / `<style>` SHA-256 and rewrites the CSP `<meta>` (marked by `<!-- auto-rehashed by pre-commit book -->`).
3. **Phase 3 — Essay weave**: inlines `src/styles/essay.css` into each stand-alone essay HTML, between the `/* essay:base */` and `/* /essay:base */` sentinel comments. Triggered by changes to `src/styles/essay.css` or any essay HTML. Means the shared color tokens, dark-mode block, typography stack, `@keyframes fadeUp`, `.reveal`, and `header.site` lockup all live in one source file rather than three. Per-essay specifics (lang-toggle UI, CJK / ja overrides, hero decorations, print hide list) stay inline in each essay file *after* the closing sentinel.

### Weave template markers

| Marker | Resolves to |
|:-------|:------------|
| `{{style:NAME}}` | Content of `src/styles/NAME.css` |
| `{{script:NAME}}` | Content of `src/scripts/NAME.js` |
| `{{json-ld:NAME}}` | Content of `src/scripts/NAME.json` |
| `{{font:NAME}}` | Raw base64 string from `src/fonts/NAME.woff2.b64` (legacy — index template currently serves fonts as `/fonts/*.woff2` URLs instead) |
| `{{svg:NAME}}` | Content of `src/svg/NAME.svg` |
| `{{content:NAME}}` | Rendered bilingual HTML from README section `<!-- section:NAME -->` |

The `{{font:}}` marker is still resolved by `weave.ts` but the current index template serves fonts as self-hosted `/fonts/*.woff2` URL references, so no `{{font:}}` markers are used. When it *is* used, it appears *inside* `@font-face` rules: `src: url('data:font/woff2;base64,{{font:spectral-700}}') format('woff2');`

## Editing Workflow

| Change | File(s) |
|:-------|:--------|
| Index content (bilingual) | `README.md`, `README.zh-TW.md` — delimited by `<!-- section:X -->` |
| Index structural | `src/index.template.html` |
| Index style | `src/styles/*.css` |
| Index script | `src/scripts/*.js` |
| Index font | `fonts/*.woff2` at web root (replace the served file); `src/fonts/*.woff2.b64` is the base64 source copy |
| Dialogue thumbnails | `src/thumbs.json` (keyed by YouTube video ID) |
| Essay content | The essay's `.html` directly (single source of truth, multilingual via `<span lang="…">`) |
| Essay style (shared) | `src/styles/essay.css` — color tokens, dark-mode block, typography, `@keyframes fadeUp`, `.reveal`, `header.site`. Inlined into each essay by pre-commit Phase 3. |
| Essay style (per-page) | The essay's inline `<style>` *after* the `/* /essay:base */` sentinel — lang-toggle UI, CJK/ja overrides, hero decorations, chapter/interlude/closing tweaks, print rules. |
| New image | Add to `assets/`, generate AVIF and WebP variants, reference inside `<noscript><img …></noscript>` — pre-commit LQIP + weave handles the rest |

### Image format negotiation

Every image is authored once inside a `<noscript>` tag with JPEG `src` / `srcset`:

```html
<noscript><img src="assets/foo.jpg"
     srcset="assets/foo-400.jpg 400w, assets/foo.jpg 800w"
     sizes="…" alt="…" width="800" height="600" loading="lazy"></noscript>
```

A probe script in `<head>` tests AVIF and WebP decode (catches Safari Lockdown Mode, which silently disables these codecs). At the bottom of `<body>`, an upgrade script reads every `<noscript>`, swaps `.jpg` for the best-supported format, and inserts the real `<img>`:

- **JS enabled** — AVIF (50–85% smaller than JPEG) or WebP fallback.
- **JS disabled** — `<noscript>` renders the JPEG natively with full responsive `srcset`.

No duplicate markup. The `<noscript>` tag is the single source of truth.

### Adding a new image

```bash
# Source JPEG (or PNG) and resized variants in assets/
bun tools/build-image-variants.ts assets/foo.jpg assets/foo-400.jpg   # one call per size variant
# --scan backfills every missing sibling under assets/ + thumbs/; --force re-encodes existing ones
# Then reference inside <noscript><img> in the template
```

Uses Bun's built-in `Bun.Image` (no `avifenc`/`cwebp` binaries needed) at the
same quality targets as before (AVIF q50, WebP q75). AVIF encode is
platform-dependent per Bun's docs — verified working on macOS arm64; if it
fails on another machine, fall back to the CLI tools for that one file:

```bash
avifenc -q 50 -s 4 assets/foo.jpg assets/foo.avif
cwebp -q 75 assets/foo.jpg -o assets/foo.webp
```

### Adding a new essay page

Essays are authored here; the public mirror picks them up once they are allowlisted (step 6).

1. Copy an existing essay (e.g. `transparent-horse.html`) as the starting skeleton — its CSS and `<head>` markup are the closest baseline. For a magazine reprint (single-language translation of an externally published piece), copy `humanist-review.html` instead — see *Reprint Idiom*.
2. Update `<title>`, `<meta name="description">`, `og:*` tags. `og:image` and `og:url` point at `https://audreyt.org/…`; old `cyberambassador.tw` links reach the same path through the 301.
3. Write content directly inline. Use `<span lang="en-GB">…</span>` / `<span lang="zh-TW">…</span>` / `<span lang="ja">…</span>` for each language variant; the existing CSS `html:has(#lang-…:checked)` rules handle visibility.
4. Add the `header.site` lockup (see *Components → site-header*).
5. Confirm the hero, interlude--dark, and closing all read in **both** light and dark mode before committing. The `--ink` always-dark token catches most regressions; eyeballing dark mode catches the rest.
6. If the essay is public CC0, add it (and its `og-*.jpg` card) to `EXACT_FILES` in `tools/mirror-public.ts`. Without that it stays off the public mirror.

### Bilingual `og:*` conventions

Two established patterns for `og:title` / `meta[name=description]` / `og:description`:

- **Prose essays, profile, index** (the majority case): all three tags stay in the page's primary locale — no cross-language gloss. `og:locale:alternate` alone signals a translation exists.
- **Bilingual recital/poem pages** (`ai-pass.html`, `ours.html`, `rewilding-the-web.html`): `og:title` and `meta[name=description]` stay in the primary locale, but `og:description` deliberately carries a one-line gloss in the *alternate* locale — the poem's identity is "same content, two languages performed together," so the link preview should hint at that duality rather than just repeat the title's language.

New essay pages default to the first pattern unless they are explicitly a bilingual recital/poem.

## Cross-site Sync

This repo (`audreyt/audreyt.org`) is the only place edits happen. Two things sit downstream of it:

- **`cyberambassador.tw` is a redirect.** The `tools/cyberambassador-redirect` worker 301-redirects every path to the same path on `audreyt.org`, with two special cases: `/` (and `/index.html`) goes to `https://audreyt.org/` with the query string kept and `lang=en` added only when no `lang` is present (so `?lang=zh-TW` survives), and `/og-image.jpg` goes to `/og-image-en.jpg`. [functions/index.ts](functions/index.ts) serves English `<head>` metadata for `/?lang=en`, so English-first links and previews still work.
- **`audreyt/audreyt` is the public CC0 mirror.** Every push to `main` runs [.github/workflows/mirror-public.yml](.github/workflows/mirror-public.yml), which syncs allowlisted files into a clone of `audreyt/audreyt` with [tools/mirror-public.ts](tools/mirror-public.ts) and commits `mirror: sync public CC0 sources from audreyt.org@<sha>`. The allowlist (`isAllowed`) is `EXACT_FILES`, plus everything under `src/`, `fonts/`, `thumbs/`, and `tests/`, plus top-level `functions/*.ts` and top-level files in `assets/` (not `assets/illustrations/`). `assertSafePublicPath` then refuses PDFs, slides, audio, `.ttf` font files, unlisted videos, `.well-known/`, and any path containing `letter`, failing the run rather than skipping them. A new public essay, OG card, or tool outside those prefixes needs an `EXACT_FILES` entry; media, slides, PDFs, and drafts never get one. `bun tools/mirror-public.ts --dry-run` lists what would sync; it reads `git ls-files`, so it sees tracked files (including staged additions) but not untracked ones.

The local checkout of the mirror (`~/w/cyberambassador.tw`, whose `origin` is `audreyt/audreyt`) is read-only in practice: never edit or commit there, because the next mirror run overwrites it. After pushing here, `git pull` there to catch up. Nothing is cherry-picked in either direction.

**Index language:** the woven index page (`index.html`) markup defaults to en-GB — `<html lang="en-GB">`, `#lang-en` checked by default in `src/index.template.html`. `src/scripts/lang-detect.js` then resolves the visitor-facing language at runtime, in this order: a `?lang=` query (`en`/`en-GB` or `zh`/`zh-TW`) wins; then an explicit prior toggle choice (`localStorage.lang` = `'zh-TW'`/`'zh'`); with neither, a `zh*` device locale (`navigator.language`) switches to zh-TW on `audreyt.org` hostnames (the hostname gate predates the redirect and is now always true in production). Stand-alone essays don't use this resolver; they default to zh-TW. SEO/social *text* metadata (`<title>`, `meta[name=description]`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, `rel=canonical`) stays zh-TW on `audreyt.org/` regardless of the visitor-facing default; only `/?lang=en` (or `?lang=en-GB`) gets the English `<head>` from `functions/index.ts`.

**Index `og:image` exception:** the index points `og:image`/`twitter:image` at the English-text portrait card (`https://audreyt.org/og-image-en.jpg`) while `og:title`/`og:description`/`meta[name=description]` stay zh-TW. This cross-language pairing is intentional, not a bug — don't "fix" it to a zh-TW image.
