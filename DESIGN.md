---
version: alpha
name: Civic Broadsheet
description: Illustrated-index homepage and multilingual long-form broadsheet & recital system for Audrey Tang. Warm cream paper, midnight ink chambers, cobalt links, terracotta/vermilion accents, and a cinnabar vertical seal, set in Spectral + Outfit + Monaspace Argon with Iansui, Noto Serif TC, Kaiti TC, and Noto Serif/Sans JP.
colors:
  primary: "#0b1425"
  secondary: "#394751"
  tertiary: "#b0361b"
  neutral: "#f9f7ef"
  ink: "#0b1425"
  ink-soft: "#132039"
  seal: "#c23a1c"
  sun: "#f7532b"
  slate: "#394751"
  gold: "#b0361b"
  gold-light: "#ffa380"
  cobalt: "#184b90"
  teal: "#146572"
  paper: "#f9f7ef"
  warm: "#f1ede1"
  surface: "#ffffff"
  heading: "#0b1425"
  text: "#22313f"
  muted: "#525f6d"
  border: "#dcd7c9"
typography:
  display-hero:
    fontFamily: Spectral
    fontSize: 5rem
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: -0.025em
  display:
    fontFamily: Spectral
    fontSize: 7.1875rem
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.032em
  headline:
    fontFamily: Spectral
    fontSize: 4.5rem
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -0.03em
  chapter-title:
    fontFamily: Spectral
    fontSize: 2.4rem
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.02em
  subtitle-italic:
    fontFamily: Spectral
    fontSize: 1.45rem
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.01em
  pullquote:
    fontFamily: Spectral
    fontSize: 2.2rem
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.01em
  lede:
    fontFamily: Spectral
    fontSize: 1.12rem
    fontWeight: 400
    lineHeight: 1.74
  body-lg:
    fontFamily: Spectral
    fontSize: 1.18rem
    fontWeight: 400
    lineHeight: 1.8
  body-md:
    fontFamily: Spectral
    fontSize: 1.05rem
    fontWeight: 400
    lineHeight: 1.76
  name-lockup:
    fontFamily: Spectral
    fontSize: 1.24rem
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.025em
  nav-ui:
    fontFamily: Outfit
    fontSize: 1rem
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0em
  eyebrow:
    fontFamily: Monaspace Argon
    fontSize: 0.72rem
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: 0.14em
  crumb:
    fontFamily: Monaspace Argon
    fontSize: 0.7rem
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
  scroll-padding-top: 86px
rounded:
  xs: 0px
  sm: 2px
  full: 9999px
components:
  nav:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.heading}"
    typography: "{typography.nav-ui}"
    padding: 16px
  nav-link-hover:
    textColor: "{colors.gold}"
  hero:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    padding: 72px
  hero-label:
    typography: "{typography.eyebrow}"
    textColor: "{colors.gold-light}"
  seal-chop:
    backgroundColor: "{colors.seal}"
    textColor: "#ffffff"
    rounded: "{rounded.xs}"
    padding: 3px
  site-header:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.heading}"
    padding: 12px
  site-header-name:
    typography: "{typography.name-lockup}"
    textColor: "{colors.heading}"
  site-header-crumb:
    typography: "{typography.crumb}"
    textColor: "{colors.muted}"
  lang-toggle:
    backgroundColor: "transparent"
    textColor: "{colors.heading}"
    rounded: "{rounded.xs}"
    padding: 10px
  chapter-title:
    typography: "{typography.chapter-title}"
    textColor: "{colors.heading}"
  pullquote:
    typography: "{typography.pullquote}"
    textColor: "{colors.heading}"
  interlude-warm:
    backgroundColor: "{colors.warm}"
    textColor: "{colors.text}"
    padding: 80px
  interlude-dark:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    padding: 80px
  closing:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    padding: 92px
  reader-next:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.heading}"
    padding: 56px
  colophon:
    backgroundColor: "{colors.ink}"
    textColor: "#ced6df"
    padding: 52px
  link:
    textColor: "{colors.cobalt}"
  link-hover:
    textColor: "{colors.gold}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.xs}"
  card-meta:
    textColor: "{colors.slate}"
    typography: "{typography.body-md}"
  skip-link:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.heading}"
    rounded: "{rounded.xs}"
    padding: 8px
  divider-hairline:
    backgroundColor: "{colors.border}"
    height: 1px
---

# DESIGN.md — Civic Broadsheet

Both the design system *and* the repo guide for `audreyt.org`, the single source of truth for the illustrated-index homepage, stand-alone Broadsheet essays, and bilingual poetry recitals. New essays, speeches, poems, and components should land inside the conventions described here. `cyberambassador.tw` no longer serves its own copy: it 301-redirects to `audreyt.org`, and the public CC0 repo `audreyt/audreyt` is a downstream mirror of this one — see *Cross-site Sync*.

## Overview

An illustrated print monograph and literary broadsheet that happens to be a website. The homepage leads with an airy cream-paper **illustrated index** — Audrey's signature paired with a vertical cinnabar `唐鳳` seal, a woodblock-inspired mountain-and-tide portrait framed by orbital brass-and-ink linework, and three *In focus* prints opening directly into testimony, Civic AI, and poetry. Clicking into any stand-alone essay or recital turns the page inside the same publication via a shared sticky masthead bar, synchronized theme and language state, `@view-transition` cross-fades, and a shared `print-horizon.webp` midnight-ink chamber.

The atmosphere is *quiet civic print*: warm cream paper, deep indigo-midnight ink (`#0b1425`), architectural hairline rules instead of boxed cards, cobalt hyperlinks, restrained terracotta/vermilion highlights, and always-dark islands (`header.hero` on readers, `.pullquote`, `.dark-chamber`, `.interlude--dark`, `.closing`, `footer.colophon`) that mark narrative turns the way a dark plate or chapter break does in a printed book. CJK typography — Iansui for display/recitals, Noto Serif TC for long-form Broadsheet prose, Kaiti TC for emphasis and epigraphs, and Noto Serif/Sans JP for Japanese — ensures every language mode reads as typeset by the same editorial hand.

The site has **no frameworks**, **no bundler**, and a **strict hash-only CSP** (`index.html` and `404.html`). Page weight and decoding are budgeted carefully (`avif` → `webp` → `jpg` negotiation, two-stage font loading, CSS-only LQIP). Treat that minimalism as a feature: if a change adds a runtime dependency, it almost certainly does not belong here.

## Colors

The palette pairs warm rag paper and deep midnight indigo with woodblock-inspired cobalt and vermilion accents, driven by CSS `light-dark()` so OS preference and explicit user overrides (`[data-theme="light"|"dark"]`) stay synchronized everywhere.

- **Ink (`--ink: #0b1425`):** Always-dark midnight surface used by reader heroes, `.interlude--dark`, `.closing`, `.pullquote`, `.dark-chamber`, and dark colophons. **Never swap `--ink` in dark mode** — those chambers hard-code light/cream foregrounds and depend on `--ink` staying dark.
- **Ink Soft (`--ink-soft: #132039`):** Lifted surface inside always-dark chambers.
- **Seal (`--seal: #c23a1c`):** Deep cinnabar stamp red (5.36:1 contrast against `#fff`, WCAG AA). Used exclusively for the vertical `唐鳳` chop across `/` and all readers (`404.html` included), and high-contrast light-on-red states such as `.dialogue-card:hover .thumb::after`.
- **Sun (`--sun: #f7532b`):** Bright vermilion reserved strictly for decorative strokes, nav hover underlines, eyebrow ticks, orbit accents, and scrollspy indicator dots — **never** behind small white text.
- **Gold / Terracotta (`--gold: light-dark(#b0361b, #ff9874)`):** Primary editorial accent — section eyebrows, chapter numerals, hover states, and active controls.
- **Gold Light (`--gold-light: #ffa380`):** Companion warm-peach accent on always-dark `--ink` surfaces (`.hero-label`, `.closing-final`, `.film-quote` left rule, dark colophon links, hero/footer SVGs). Replaces legacy brass `rgba(201,169,97,…)` values.
- **Cobalt (`--cobalt: light-dark(#184b90, #8cbfff)`):** Primary hyperlink blue, with a ~38% opacity underline that sharpens to full colour on hover (`--gold`). In `essay.css`, `--teal` aliases `var(--cobalt)` for backwards compatibility with legacy essay rules.
- **Teal (`--teal: light-dark(#146572, #74cfcb)` on index):** Secondary woodblock mineral hue used in the 6-Pack of Care system and homepage accents.
- **Paper (`--paper: light-dark(#f9f7ef, #101928)`):** Page ground — warm cotton rag in light mode, deep indigo night in dark mode.
- **Warm (`--warm: light-dark(#f1ede1, #162235)`):** Lifted editorial band (`.band-warm`, `.bio`, `.interlude--warm`, `.author`).
- **Surface (`--surface: light-dark(#ffffff, #1b2940)`):** Crisp foreground surface for search inputs, `.readbar`, `.totop`, and `.skip-link`.
- **Heading (`--heading: light-dark(#0b1425, #f5efe2)`):** Display and structural headings.
- **Text (`--text: light-dark(#22313f, #d3d7df)`):** Long-form reading prose.
- **Muted (`--muted: light-dark(#525f6d, #98a4b5)`):** Secondary copy, crumbs, colophon notes, captions.
- **Slate (`--slate: light-dark(#394751, #bdc8d2)`):** Mid-contrast utility tone for metadata, captions, and light-mode orrery dust.
- **Border (`--border: light-dark(#dcd7c9, rgba(245, 239, 226, 0.14))`):** Hairline structural rules.

### Dark mode & shared theme persistence

Both `src/styles/base.css` (index) and `src/styles/essay.css` (all 6 readers) declare `color-scheme: light dark` on `:root` and override `:root[data-theme="light"] { color-scheme: light; }` / `:root[data-theme="dark"] { color-scheme: dark; }`. Every semantic colour uses CSS `light-dark(lightVal, darkVal)`.

| Token | Light | Dark |
|:------|:------|:-----|
| `--ink` *(invariant)* | `#0b1425` | `#0b1425` |
| `--seal` *(invariant)* | `#c23a1c` | `#c23a1c` |
| `--sun` *(invariant)* | `#f7532b` | `#f7532b` |
| `--paper` | `#f9f7ef` | `#101928` |
| `--warm` | `#f1ede1` | `#162235` |
| `--surface` | `#ffffff` | `#1b2940` |
| `--heading` | `#0b1425` | `#f5efe2` |
| `--text` | `#22313f` | `#d3d7df` |
| `--muted` | `#525f6d` | `#98a4b5` |
| `--slate` | `#394751` | `#bdc8d2` |
| `--border` | `#dcd7c9` | `rgba(245, 239, 226, 0.14)` |
| `--cobalt` | `#184b90` | `#8cbfff` |
| `--gold` | `#b0361b` | `#ff9874` |
| `--gold-light` | `#ffa380` | `#ffa380` |
| `--teal` *(index)* | `#146572` | `#74cfcb` |

The 3-state theme switcher (`#theme-btn` — Auto / Paper / Night) lives in the homepage `<nav>` and all 6 readers' `<header class="site">`. They share the single key `localStorage.theme` (`'light'` | `'dark'`, removed for `'auto'`), applying `root.dataset.theme` synchronously before first paint to prevent theme flash, cycling via `nextTheme()` (`auto` → opposite of OS → OS → `auto`) so the first click always visibly flips the theme, and briefly adding `:root.theming` on manual toggle for a smooth 0.32 s cross-fade. The two Reprint Idiom pages (`humanist-review.html`, `noema-pace.html`) retain their own self-contained `.themeBtn` script (reading and writing the same `localStorage.theme` key at the end of `<body>`, storing `'auto'`, and cycling `auto → light → dark`).

**Never** write dark-mode colour overrides using bare `@media (prefers-color-scheme: dark)` without guarding `:root:not([data-theme="light"])` and pairing `:root[data-theme="dark"]` — otherwise manual Light/Dark switching breaks contrast (e.g. dark ink on dark paper or inverted signatures on cream). Prefer `light-dark()` wherever a colour property accepts it.

## Typography

Three self-hosted Latin families and four CJK faces share the publication (`font-synthesis: none` throughout):

- **Spectral** — editorial serif for display headlines, chapter titles, pullquotes, and all Latin long-form reading copy. Relaxed display tracking (`-0.032em` to `-0.02em`) lets serifs breathe.
- **Outfit** (`/fonts/outfit.woff2`, variable 100–900) — geometric humanist sans for navigation links, controls, and clean UI actions across both `/` and all 6 readers (falling back to Source Sans 3 / system sans).
- **Monaspace Argon** (`/fonts/monaspace-argon-400.woff2`) — editorial monospace for eyebrows, folio indices (`01`–`10`), `PL. 01–04` plate captions, breadcrumbs, `.readbar` numerals/percentages, `CC0` marks, and `404.html` chrome.
- **Iansui Regular (400)** — Mandarin display, UI chrome, homepage body, and poetry recital face. Self-hosted in two subset waves on `/` (`iansui-critical.woff2` + `iansui-index.woff2`); loaded via Google Fonts on stand-alone readers.
- **芫荽（改） Bold (`HerbStudyModified`, 700)** — only the zh-TW poem cards, six care headings and case-study heading on `/`, and the zh-TW chapter titles in the three recitals. Keep this a separate family: registering it as Iansui 700 would also embolden the small seal and care-map chips. Keep the poem titles and verse at 400.
- **Noto Serif TC** — loaded via Google Fonts (`400;600;700`) on all three Broadsheet prose essays (`transparent-horse.html`, `good-enough-ancestor.html`, `collaborative-immune-system.html`) for zh-TW reading body (`1.1rem / 2.05`, `0.035em` tracking) and 700-weight headings.
- **Kaiti TC** (`'Kaiti TC', 'DFKai-SB', 'BiauKai', 'STKaiti'`) — brush-script cursive for zh-TW emphasis (`<em>`), blockquotes, closing lines, and the homepage zh-TW hero quote.
- **Noto Serif JP / Noto Sans JP** — Japanese display and body stack on `collaborative-immune-system.html` (bold 700 substitutes for italic emphasis).
- **Reprint Idiom faces** — `humanist-review.html` and `noema-pace.html` carry their own host-magazine stacks (justfont 蘭陽明體/蘭陽黑體, system SC/JP Mincho, self-hosted Spectral Latin).

### Two-stage font loading (index only)

The woven `index.html` ships self-hosted `/fonts/*.woff2` in two waves (`font-src 'self'`):

1. **Stage 1 (in `<head>`):** `<link rel="preload">` for `spectral-400.woff2`, `spectral-400i.woff2`, `outfit.woff2`, `monaspace-argon-400.woff2`, and `iansui-critical.woff2`. `src/styles/base.css` declares Stage-1 Spectral (`300`, `400`, `400i`, `700` with Latin `unicode-range` so CJK punctuation stays in the CJK face), `Outfit`, and `Monaspace Argon`; `src/styles/iansui.css` declares the critical Iansui subset.
2. **Stage 2 (after `<nav>`):** `src/styles/fonts-stage2.css` declares remaining Spectral weights (`500`, `600`, italic `500–700`) and `src/scripts/fonts-load.js` loads the rest-glyph Iansui subset (`iansui-index.woff2`).

Stand-alone readers self-host `Outfit` and `Monaspace Argon` from `/fonts/*.woff2` (via `essay.css`) and load `Spectral`, `Source Sans 3`, `Iansui` (plus `Noto Serif TC` on Broadsheet essays, and `Noto Serif/Sans JP` on the trilingual essay) from Google Fonts.

The index and recitals share `src/styles/iansui-display.css` and one on-demand `/fonts/iansui-display-700.woff2`. Never preload it. The subset contains only Han characters and CJK punctuation, so Latin in mixed headings stays in the existing stack. The font files retain their own licence (`fonts/iansui-OFL.txt`), separate from the site's CC0 text.

### Typography levels

| Token | Usage |
|:------|:------|
| `display` | Homepage hero `h1` (`min(7.94vw, 115px)`, `-0.032em`). |
| `display-hero` | Reader `<header class="hero"> h1` (`clamp(2.6rem, 6.2vw, 5rem)`, `-0.025em`). |
| `headline` | Homepage `.section h2` (`clamp(2.25rem, 4.25vw, 4.5rem)`, `-0.03em`). |
| `chapter-title` | Reader `.chapter-title` (`clamp(1.6rem, 3vw, 2.4rem)`). |
| `subtitle-italic` | Reader `.hero-subtitle` (`clamp(1.08rem, 2vw, 1.45rem)`). |
| `pullquote` | `.interlude blockquote`, homepage `.pullquote blockquote`. |
| `lede` | Reader `.hero-lede` (`clamp(1rem, 1.35vw, 1.12rem)`). |
| `body-lg` | Reader `.chapter-body p` (`clamp(1.06rem, 1.35vw, 1.18rem)` prose; `clamp(1.08rem, 1.4vw, 1.2rem)` poetry). |
| `body-md` | Homepage `.section p` (`1.05rem / 1.76`). |
| `name-lockup` | `header.site .name` (`1.24rem`, 600). |
| `nav-ui` | Homepage `<nav>` & reader controls (`Outfit`, `0.92–1rem`). |
| `eyebrow` | `.hero-label`, `.section-label`, `.genre`, `.reader-next-kicker` (`Monaspace Argon`, uppercase, `0.115–0.16em`). |
| `crumb` | `header.site .crumbs` (`Monaspace Argon`, `0.7rem`, switches to `--cjk` in zh-TW). |

### CJK typesetting & poetry boundary

`src/styles/essay.css` (and `src/styles/base.css` on `/`) applies progressive CJK typesetting to long-form prose: `hanging-punctuation: first allow-end last`, `text-spacing-trim: trim-start`, `line-break: strict`, and `text-align: justify; text-justify: inter-ideograph` on `.chapter-body` / `.hero-lede`. Poetry readers carry `<body class="reader-poetry">` so `essay.css` explicitly preserves **ragged-right (`text-align: left`)** verse lines and centres the opening `.hero-lede` stanza under `<h1>`.

## Layout

Fluid single-column editorial rhythm using `--measure: min(88%, 1280px)` for full-width mastheads, index bands, and reader `header.site .site-inner`, stepping down by content lane:

- **1280 px (`--measure`)** — homepage `<nav>`, `.hero-grid`, `.selection`, `.section`, `.divider-arc`, and reader `header.site .site-inner`.
- **900 px** — reader `.hero-content`.
- **860 px** — `.chapter`, `.reader-next-inner`.
- **680 px** — Broadsheet prose `.chapter-body`, `.divider`.
- **640 px** — Broadsheet `.hero-lede`, `.closing-final`.
- **600 px** — Poetry recital `.chapter-body` (`body.reader-poetry`); `560 px` centred poetry `.hero-lede`.

## Elevation & Depth

Predominantly flat, building hierarchy through tonal bands and hairline borders rather than drop shadows:

- `paper` → `warm` (`.band-warm`, `.bio`, `.interlude--warm`, `.author`) → `surface` (`.readbar`, `.totop`, inputs).
- Always-dark `--ink` chambers (`.pullquote`, `.dark-chamber`, reader `header.hero`, `.interlude--dark`, `.closing`, `footer.colophon`) provide structural depth without cards.

Shadows are reserved strictly for floating overlays and state elevation: `#site-index` dialog backdrop, `.readbar` & `.totop` (`0 6px 20px rgba(11, 20, 37, 0.12)`), `.lightbox`, and dark-mode `.image-illustration img`.

## Shapes

Architectural sharpness throughout (`--radius-xs: 0`, `--radius-sm: 0`). Images, woodblock print mats, the vertical `唐鳳` chop, buttons, `.totop`, `.cc0-mark`, and language toggles are sharp-cornered. Intentional exceptions:

- `.hero-scroll` primary CTA on `/` (`border-radius: 100px` pill).
- `.readbar` floating progress strip (`border-radius: 2px`).
- Circular micro-indicators: `.rail a i` scrollspy dots, `.award-dot`, `.work-num::before`, and `.dialogue-card .thumb::after` play badge.

## Components

### `nav` (homepage)

Sticky translucent top bar (`background: color-mix(in srgb, var(--paper) 92%, transparent); backdrop-filter: blur(14px); border-bottom: 1px solid var(--border)`). Left: inline signature SVG + vertical `--seal` `唐鳳` chop. Centre: links strictly in page reading order (`Writing | Civic AI | Film ↗ | Talks | About | Connect` / `文集 | 仁工智慧 | 紀錄片 ↗ | 演講 | 關於 | 聯絡`) with continuous scroll-spy underlining. Right: `#site-index` search trigger (`⌘K` shortcut), 3-state `#theme-btn` (Auto / Paper / Night), language toggle, and mobile menu toggle.

### `hero` (homepage vs readers)

- **Homepage (`src/index.template.html`):** Light-paper two-column `.hero-grid` (49% / 51%). Left: vermilion-ticked eyebrow, Spectral `h1` (`Audrey Tang` / animated calligraphy nameplate SVG), italic/Kaiti hero quote, pill CTA (`Explore the work`) + secondary link (`About & roles`). Right: `assets/audrey-tide.webp` mountain-and-tide portrait layered between `.atlas-back` and `.atlas-front` orbital SVGs, captioned `PL. 01–04 · Portraits` linking into the 4-plate CSS `:target` lightbox.
- **Stand-alone readers (`essay.css`):** Always-dark `--ink` chamber anchored at the bottom by `assets/print-horizon.webp` (the same horizon print used by the homepage's geothermal pullquote). Vertical budget (`min-height: min(calc(100svh - 68px), 840px)`) keeps eyebrow, `h1`, subtitle, lede, ridge art, and `READ ↓` composed inside a single desktop viewport. Decorative `.hero-year` watermarks sit high in the upper-right sky, clear of the ridge, and hide on narrow mobile viewports.

### `selection` — In Focus prints (homepage)

Three-column woodblock showcase (`print-ancestor.webp`, `print-care.webp`, `print-rewilding.webp`) framed in subtle museum mats (`--warm` fill, hairline `--border`), introducing Testimony, Civic AI, and Poetry with `Monaspace Argon` / `Iansui` genre eyebrows.

### `site-header` & controls (all 6 readers)

Sticky full-bleed translucent top bar matching the homepage `<nav>` (`68px` desktop, `58px` mobile, hairline `border-bottom`):

```html
<header class="site">
    <div class="site-inner">
        <a class="name" href="/">Audrey&nbsp;Tang <span class="cjk">唐鳳</span></a>
        <div class="crumbs">
            <span><span lang="en-GB">Essay Title</span><span lang="zh-TW">篇名</span></span>
            <span class="cjk-tag"><span lang="en-GB">Genre</span><span lang="zh-TW">體裁</span></span>
        </div>
        <div class="site-controls">
            <button type="button" id="theme-btn" class="theme-toggle needs-js" ...>...</button>
            <label for="lang-en" class="lang-toggle" role="button" tabindex="0" ...>...</label>
        </div>
    </div>
</header>
```

- `header.site .name` leads with a terracotta `←` arrow and ends with the vertical `--seal` `唐鳳` chop.
- `.crumbs` renders beside a hairline vertical divider (`Monaspace Argon` in EN, `--cjk` in zh-TW, `--sans-ja` in ja) and hides below `840px`.
- `.site-controls` houses the shared 3-state `#theme-btn` and language toggle (2-lang checkbox `<label>` or 3-lang radio group on `collaborative-immune-system.html`). All toggles handle `Enter` and `Space` keydown events.

### `chapter`, `interlude`, `closing` (readers)

- `.chapter` (`860px` max) with centred `.chapter-num` (`var(--gold)`) and `.chapter-title`. `.chapter-body` (`680px` prose; `600px` poetry) with Kaiti emphasis in zh-TW (bold in ja) and left-ruled blockquotes.
- `.interlude--warm` (`--warm` + top/bottom hairlines) and `.interlude--dark` (`--ink` + `--gold-light` pullquote).
- `.closing` (`--ink`, always-dark) with `.closing > .chapter { padding: 0; }` in CSS (zero inline `style="..."` attributes) and `.closing-final` separated by a `color-mix(in srgb, var(--gold-light) 28%, transparent)` rule.

### `author`, `reader-next` & `colophon` (readers)

- **`.author` (Broadsheet essays):** `--warm` band with Audrey's signature SVG linked to `/` and localized bio (EN / ZH-TW / JA). Signature dark-mode inversion is gated cleanly on `:root:not([data-theme="light"])` + `:root[data-theme="dark"]`.
- **`.reader-next` (all 6 readers):** Cardless hairline-ruled two-column spread on `--paper` right above `footer.colophon`. Left column returns to `/#essays` or `/#poems`; right column links to the next piece in the curated 6-reader cycle (*Good Enough Ancestor* → *Collaborative Immune System* → *Transparent Horse* → *Rewilding the Web* → *Pass Pulled, Convene the Ensemble* → *Ours* → *Good Enough Ancestor*), localized in EN / ZH-TW / JA. Print-hidden.
- **`footer.colophon`:** Always-dark `--ink` chamber with rotating footer orrery SVG, sharp `Monaspace Argon` `CC0` badge, and localized provenance + CC0 1.0 dedication.

### Cardless ledgers & Dark Chamber (homepage)

The redesigned index replaces boxed cards with hairline-ruled editorial spreads: `.essay-bar` + `.essay-card--featured` (vermilion left bar visible in both EN and zh-TW), dynamic bibliography (`12 publications · 2024–2026`), `.credentials` three-pillar dossier strip above `.bio-grid` + `.bio-roles`, `.awards-ledger`, `.work-grid` + `.case-study`, and `.dark-chamber` (Portrait Study `PL. 03` prelude + projector-beam door to `audreyt.box`).

### Reader aids (Broadsheet essays)

Standard across all three Broadsheet essays (JS-gated, no-JS safe, print-hidden):

- **`.rail`** — fixed left scrollspy dots (`≥1180px`) with `var(--sun)` active dot and `Monaspace Argon` numeral labels.
- **`.readbar`** — sharp `2px`-radius frosted floating bar on `--surface` showing numeral chip, language-following section title, tabular-nums read %, and `Copy link` anchor button.
- **`.totop`** — sharp `40×40px` hairline square back-to-top button (`var(--surface)`, `var(--mono)`), honouring reduced motion.
- **`.divider-mark`** — tiny orbiting orrery dot between chapters (`essay.css`, motion opt-in).
- **Living hero SVGs** — subtle breathe/orbit/glint animations (`prefers-reduced-motion: no-preference`), harmonized in `--gold-light` peach-vermilion strokes.

### Cross-page transitions

All primary pages (`index.html`, all 6 readers, `404.html`, `humanist-review.html`, and `noema-pace.html`) opt into smooth cross-document view transitions when motion is allowed:

```css
@media (prefers-reduced-motion: no-preference) {
    @view-transition { navigation: auto; }
    ::view-transition-group(root) { animation-duration: 220ms; }
}
```

## Reprint Idiom (`humanist-review.html` & `noema-pace.html`)

Magazine reprints are self-contained translations of pieces published elsewhere where the host publication's identity leads the design. They live **outside** the `essay:base` weave (no sentinel comments, own palette/typography/chrome), while sharing three site-wide continuity contracts: `<header class="site">` linking back to `/`, `localStorage.theme` synchronization, and `@view-transition { navigation: auto; }`.

- **`humanist-review.html` (zh-TW):** Coral / peach / plum palette, justfont 蘭陽明體 & 蘭陽黑體, halftone butterfly plate, TOC grid, plum vertical-rl finale.
- **`noema-pace.html` (30 languages):** Forest / amber / vermilion on stone paper, 1,000-dot cohort stag plate (`tools/build-noema-pace-art.mjs`), dynamic 30-language selector (`?lang=` → `localStorage['noema-lang']` → legacy `zh-script` → `navigator.languages` → `zh-TW`), lazy-loaded justfont kit for `zh-TW` only, RTL & script-specific typography support.

At `n = 2`, shared reprint chrome remains inline per file; if a third reprint lands, extract `src/styles/reprint.css` with a second sentinel pair in `pre-commit.ts`.

### `orrery` — the live instrument (index)

Three mounts share one hand-written WebGL2 point-sprite renderer, `src/scripts/orrery-gl.js` (no library, no bundler):

| Mount | Attribute | Register |
|:------|:----------|:---------|
| Work thesis medallion | `data-orrery="hero"` on `.orrery--hero` | ink on paper (boosted `gain: 1.95` + `--slate` dust for cream legibility) / luminous on night |
| 6-Pack of Care dial | `data-orrery="care"` on `.care-map-stage` (inside `.care-map-dial`) | ink on paper — **premultiplied over**, the cycle turning |
| Footer | `data-orrery="footer"` on `.orrery--footer` | light on `--ink`, ¾ density closing bookend |

- The 6-Pack of Care uses six distinct WCAG-AA woodblock hues in `orrery.css` (`--care-p1..p6`: vermilion, ochre, teal, cobalt, pine, indigo-plum) across both light and dark schemes, with bi-directional `.is-lit` synchronization across all six chips and `#care-pack-1..6` cards, Pack 5/6 SVG fallbacks, and a `1080px` single-column breakpoint so chip labels never collide with the dial rim.
- `hue()` resolves CSS `var()` / `color-mix()` dynamically via a probe element, rebuilding buffers on scheme changes; `.is-live` retires SVG strata under `@media screen` only, preserving full engraving fallback for print, no-JS, no-WebGL2, and lost contexts. `prefers-reduced-motion: reduce` draws one still frame.

### `motes` — the air of the dark islands (index)

`src/scripts/motes.js` renders dependency-free Canvas 2D glow sprites (`data-motes="air"` on press/footer, `"beam"` on the film projector cone, `"geo"` on the geothermal ridge pullquote rising from `print-horizon.webp`). Mounts gain `.is-live` only after acquiring a 2D context, draw at ~30 fps only when visible, cap DPR at 2, and render one still frame under reduced motion. The film band is a door (`data-box-link` appending `?lang=en|zh`) to [audreyt.box](https://audreyt.box/).

## Do's and Don'ts

The non-negotiable rules. Most originate from past incidents.

- **Do** treat `--ink: #0b1425` as a literal always-dark surface token. **Never** swap it in dark mode.
- **Do** use `--seal: #c23a1c` for white text on red (`唐鳳` chop, play-icon hover) and keep `--sun: #f7532b` decorative-only (rules, ticks, dots) so small text always passes WCAG AA.
- **Do** drive light/dark colours with `light-dark()` (or guard manual `[data-theme]` explicitly). **Never** add bare `@media (prefers-color-scheme: dark)` colour overrides that fight `:root[data-theme="light"|"dark"]`.
- **Do** include `<header class="site">` (with `.site-inner`, `--seal` chop, `.crumbs`, `#theme-btn`, and `.lang-toggle`) and `.reader-next` on every new Broadsheet essay or recital.
- **Do** assemble `index.html` via `bun weave.ts` (and poetry readers via `bun run build:poetry`). **Never** edit `index.html` or generated poetry HTMLs by hand.
- **Don't** put `style="…"` attributes in templates or essays. Strict CSP hashes `<style>` elements only; use classes (`section.closing > .chapter`, `.closing .ask`, etc.).
- **Do** use `<noscript><img …></noscript>` + upgrade script for index/diagram photos, and keep new values inside the token vocabulary.
- **Do** localize every string across all active page modes (`en-GB`, `zh-TW`, and `ja` on trilingual pages) and follow `prep-voice` conventions (e.g., `"Traditional Mandarin"`, never `"Traditional Chinese"`; zero Simplified Chinese in `zh-TW`).
- **Don't** introduce frameworks, bundlers, CSS preprocessors, or runtime CDNs.
- **Don't** edit or commit in the `audreyt/audreyt` mirror checkout (`~/w/cyberambassador.tw`).
- **Do** gate progressive-enhancement layers behind `.is-live` / `.js` so no-JS and print remain complete.

---

# Repo Guide

Everything below this line is the operational guide.

## Architecture

```
README.md, README.zh-TW.md          ← bilingual content source of truth for woven homepage
src/
├── index.template.html             ← homepage skeleton ({{content:X}}, {{style:X}}, {{script:X}}, {{svg:X}})
├── ai-pass.template.html           ← poetry reader templates (compiled by tools/build-poetry.ts)
├── ours.template.html
├── rewilding-the-web.template.html
├── thumbs.json                     ← dialogue thumbnail metadata
├── svg/                            ← inline SVG markup (signature, logos, divider-arc, orreries)
├── fonts/                          ← base64 WOFF2 sources + iansui-index.meta.json
├── styles/
│   ├── base.css                    ← index tokens (light-dark), Stage-1 fonts, nav, hero, selection
│   ├── iansui.css                  ← Iansui @font-face ({{iansui-*}} placeholders)
│   ├── iansui-display.css          ← scoped 700 face, shared by index and recitals
│   ├── fonts-stage2.css            ← Stage-2 Spectral weights → /fonts/
│   ├── components.css              ← index sections, #site-index, ledgers, dark-chamber, lightbox, print
│   ├── orrery.css                  ← WebGL orrery + 6-Pack of Care dial + .divider-arc
│   ├── essay.css                   ← shared reader baseline (inlined into all 6 readers by Phase 3 & build-poetry)
│   └── noscript-reveal.css
└── scripts/
    ├── lang-detect.js              ← homepage language + theme bootstrap (<head>)
    ├── fonts-load.js               ← preload Iansui rest subset
    ├── image-probe.js              ← AVIF/WebP decode probe
    ├── image-upgrade.js            ← noscript <img> upgrade, #site-index search, theme/lang/scroll-spy
    ├── orrery-gl.js                ← WebGL2 point-sprite orrery (thesis / care / footer)
    ├── motes.js                    ← Canvas 2D glow dust + geothermal fault plates
    └── structured-data.json        ← JSON-LD (schema.org Person)
fonts/                              ← self-hosted WOFF2: Spectral, Outfit, Monaspace Argon, Iansui
assets/                             ← audrey-tide*.webp, print-{ancestor,care,rewilding,horizon}.webp, portraits
tools/                              ← build-fonts, build-iansui, build-image-variants, build-poetry, mirror-public, …
index.html                          ← GENERATED by `bun weave.ts`. Do not edit by hand.
transparent-horse.html              ← stand-alone Broadsheet essay (en-GB / zh-TW)
good-enough-ancestor.html           ← stand-alone Broadsheet essay (en-GB / zh-TW)
collaborative-immune-system.html    ← stand-alone Broadsheet essay (en-GB / zh-TW / ja)
ai-pass.md → ai-pass.html           ← bilingual interview verse (generated by tools/build-poetry.ts)
ours.md → ours.html                 ← bilingual recital (generated by tools/build-poetry.ts)
rewilding-the-web.md → rewilding-the-web.html ← bilingual recital (generated by tools/build-poetry.ts)
humanist-review.html                ← stand-alone Reprint Idiom (zh-TW)
noema-pace.html                     ← stand-alone Reprint Idiom (30 languages)
404.html                            ← self-contained error page (CSP hash, script-src 'none')
weave.ts / pre-commit.ts / dev.ts   ← build, hook & dev preview scripts
tests/weave-work-care-map.test.ts   ← structural contract tests
```

## Build Pipeline

```bash
bun weave.ts                 # assemble index.html (template + content + CSP hashes)
bun weave.ts --check-fonts   # verify both regular and display subsets
bun tools/build-fonts.ts --regen # regenerate Iansui subsets after adding new zh-TW characters on /
bun run build:poetry         # regenerate ai-pass.html, ours.html, rewilding-the-web.html from *.md + templates + essay.css
bun pre-commit.ts --force    # full pipeline: LQIP + weave index.html + Phase 3 essay.css sync into all 6 readers
bun test                     # run structural weave tests
bun dev.ts                   # local preview server with live reload on :4321
```

If the set of characters in those bold headings changes, run `bun tools/build-fonts.ts --display /path/to/HerbStudyModified-Bold.ttf` (FontTools `pyftsubset` with Brotli). This offline step reads the woven homepage and poetry templates; it does not replace either regular subset. Keep the original 1.012 TTF outside the checkout. Regenerate the affected pages and commit them with `fonts/iansui-display-700.woff2` and `src/fonts/iansui-display.meta.json`. Normal builds need neither the TTF nor FontTools.

The pre-commit hook (`pre-commit.ts`, symlinked from `.git/hooks/pre-commit`) runs three phases:

1. **Phase 1 — LQIP:** Recomputes `--lqip` values in `src/styles/components.css` for changed images.
2. **Phase 2 — Weave:** Runs `bun weave.ts` when `src/`, `weave.ts`, `README.md`, or `README.zh-TW.md` change, recomputing inline `<script>`/`<style>` SHA-256 CSP hashes.
3. **Phase 3 — Essay weave:** Inlines `src/styles/essay.css` between `/* essay:base */` and `/* /essay:base */` across all six readers (`transparent-horse.html`, `good-enough-ancestor.html`, `collaborative-immune-system.html`, `ai-pass.html`, `ours.html`, `rewilding-the-web.html`).

### Weave template markers (`index.template.html`)

| Marker | Resolves to |
|:-------|:------------|
| `{{style:NAME}}` | Content of `src/styles/NAME.css` |
| `{{script:NAME}}` | Content of `src/scripts/NAME.js` |
| `{{json-ld:NAME}}` | Content of `src/scripts/NAME.json` |
| `{{svg:NAME}}` | Content of `src/svg/NAME.svg` |
| `{{content:NAME}}` | Rendered bilingual HTML from README section `<!-- section:NAME -->` |

## Editing Workflow

| Change | File(s) |
|:-------|:--------|
| Index content (bilingual) | `README.md`, `README.zh-TW.md` (`<!-- section:X -->`), then `bun weave.ts` (regen Iansui if new ZH chars) |
| Index structure / styles / scripts | `src/index.template.html`, `src/styles/{base,components,orrery}.css`, `src/scripts/*.js` |
| Shared reader baseline | `src/styles/essay.css` → run `bun run build:poetry` + sync `/* essay:base */` (or `bun pre-commit.ts --force`) |
| Broadsheet essay content / page CSS | `transparent-horse.html`, `good-enough-ancestor.html`, `collaborative-immune-system.html` directly (after `/* /essay:base */`) |
| Poetry recital content / templates | `*.md`, `src/*.template.html`, `tools/build-poetry.ts` → run `bun run build:poetry` |
| Reprint Idiom pages | `humanist-review.html`, `noema-pace.html` directly (outside `essay:base`) |
| Error page | `404.html` directly (recompute `style-src 'sha256-...'` hash whenever `<style>` changes) |
| New image | Add to `assets/`, run `bun tools/build-image-variants.ts`, reference via `<noscript><img>` |

### Adding a new essay or poetry page

1. For a Broadsheet prose essay, copy `transparent-horse.html` (or `collaborative-immune-system.html` if trilingual); for a bilingual poem, add a `*.md` + `src/*.template.html` entry to `tools/build-poetry.ts`; for a magazine reprint, copy `humanist-review.html`.
2. Update `<title>`, `<meta name="description">`, `og:*`, favicons, and `theme-color` (`#101928` dark / `#f9f7ef` light).
3. Include the unified `<header class="site">` lockup (with `#theme-btn` and `.lang-toggle`) and `.reader-next` spread linking back to `/#essays` or `/#poems` and into the reading arc.
4. Register new Broadsheet/poetry HTML files in `pre-commit.ts` (`ESSAY_FILES`) and, if public CC0, in `tools/mirror-public.ts` (`EXACT_FILES`, alongside its `og-*.jpg`).
5. Verify Light, Dark, and explicit `[data-theme]` switches across all language modes before committing.

### Bilingual `og:*` conventions

- **Prose essays, profile, index:** `og:title`, `meta[name=description]`, and `og:description` stay in the primary locale; `og:locale:alternate` signals translations.
- **Bilingual recital/poem pages (`ai-pass.html`, `ours.html`, `rewilding-the-web.html`):** `og:title` and `meta[name=description]` stay in `zh-TW`, while `og:description` carries a one-line gloss in `en-GB` to signal the bilingual performance.

## Cross-site Sync

This repo (`audreyt/audreyt.org`) is the single source of truth:

- **`cyberambassador.tw` redirects here.** `tools/cyberambassador-redirect` 301-redirects every path to `audreyt.org`, adding `?lang=en` to `/` when no `lang` param is present and redirecting `/og-image.jpg` → `/og-image-en.jpg`. `functions/index.ts` serves English `<head>` metadata for `/?lang=en`.
- **`audreyt/audreyt` is the public CC0 mirror.** Pushing to `main` triggers `.github/workflows/mirror-public.yml` → `tools/mirror-public.ts`, mirroring strictly allowlisted files (`EXACT_FILES` + `src/`, `fonts/`, `thumbs/`, `tests/`, `functions/*.ts`, top-level `assets/*`) while refusing PDFs, slides, audio, `.ttf`, unlisted videos, `.well-known/`, `assets/illustrations/`, and paths containing `letter`. Check with `bun tools/mirror-public.ts --dry-run`.

**Language & theme resolution order:**
- **Homepage (`index.html`):** `?lang=` (`en`/`en-GB` or `zh`/`zh-TW`) → `localStorage.lang` → `zh*` `navigator.language` → `en-GB` default. SEO `<head>` stays `zh-TW` on `/` (with intentional cross-language English `og-image-en.jpg`); `/?lang=en` serves English `<head>` via `functions/index.ts`.
- **Stand-alone Broadsheet essays & poetry readers:** `?lang=` (`en`/`zh`/`ja` where supported) → `localStorage.lang` → `navigator.languages` (`ja*` on trilingual essay, `zh*` → `zh-TW`, otherwise `en-GB`) → `zh-TW` static HTML default when JS is disabled.
- **Theme (homepage, all 6 readers, reprints):** `localStorage.theme` (`'light'` | `'dark'`) applied to `:root[data-theme]` before first paint; unset follows OS `prefers-color-scheme`.
