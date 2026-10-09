# DESIGN.md — SS Integration "Blueprint & Steel"

<!-- impeccable:design-schema 1 -->
<!-- Direction: Blueprint & Steel (roll key 59a0db80, chosen by user 2026-08-26, code-led build) -->

The website is a **living construction document**. Every section reads like a precision
engineering drawing that happens to be alive: the layout grid is a visible construction
armature, measurements are real content, and the visitor reads the company the way an
engineer reads a drawing sheet — title block first, then coordinates, then detail.

## Color Strategy — Committed

One saturated color carries the identity; neutrals do the work.

| Role | Value | Usage |
|---|---|---|
| `--ssi-blue` | `#076abb` | Brand anchor: links, active states, primary actions, section accents |
| `--ink` | `#0a2540` | Deep navy-ink for headings and dark panels (drawing ink, not black) |
| `--paper` | `#f7f9fb` | Page ground (drafting paper white) |
| `--panel` | `#ffffff` | Card/sheet surfaces |
| `--line` | `#c9d6e2` | Hairline rules, grid lines, borders |
| `--stamp-red` | `#c8102e` | The single warm accent — used ONLY for the primary CTA "stamp" and required-attention states. Never decorative. |
| `--steel` | `#5b6b7a` | Secondary text on light ground |

Dark sections (`--ink` ground) invert: text `#e8eef4`, lines `rgba(201,214,226,.18)`,
blue lifts to `#3d9bd9`. Contrast floor WCAG AA everywhere; body text on `--paper` is
`--ink` or `--steel` at ≥4.5:1.

## Typography

Thai-first. One family carries both languages so TH/EN pages feel identical.

- **Display + UI: [Anuphan](https://fonts.google.com/specimen/Anuphan)** — Thai/Latin
  sans with drafting-instrument geometry. Weights: 400/500/600/700.
- **Numerals & data: Anuphan with `font-feature-settings: "tnum"`** — tabular figures
  for metrics, registration numbers, phone numbers, dates.
- Body measure 65–75ch; display clamp(2rem, 5vw, 3.75rem), tracking -0.02em max;
  line-height 1.65 body / 1.15 display.
- Self-hosted WOFF2 under `fonts/`, `font-display: swap`, subset to Thai+Latin.
- No second family. Hierarchy comes from weight and size steps only (1.25 ratio).

## Grid as Identity

A visible 12-column armature at 8px baseline rhythm:

- Faint blueprint grid (`repeating-linear-gradient`, `--line` at ~35% alpha, 96px cells)
  rendered ONLY inside hero media and section dividers — never behind body copy.
- Section edges snap to the grid; hairline rules (`1px --line`) separate sections
  instead of shadows.
- Dimension callouts: small caps labels with rule ticks (like drawing dimensions) used
  sparingly to annotate real facts (year, capital, project count).
- Title block: every page's hero ends in a drawing-style title strip — company name,
  page designation, revision date, sheet number — set in tabular numerals between
  hairlines.

## Components

- **Buttons:** rectangular, 2px radius. Primary = `--ssi-blue` fill, white text.
  The ONE red element per viewport is the quote CTA styled as an inspection stamp:
  `--stamp-red` border + text on `--panel`, uppercase, letter-spacing .08em,
  slight -1deg rotation on hover only.
- **Cards ("sheets"):** flat `--panel` on `--paper`, 1px `--line` border, no shadow
  at rest. Hover: border turns `--ssi-blue`, corner fold marker (CSS triangle, 12px)
  appears top-right like a revised-drawing flag. NO left color bars, NO gradients.
- **Service tabs:** left index column styled like drawing sheet numbers (S-01…S-06),
  active row gets a blue fill and a filled corner marker.
- **Metrics:** instrument-grade stat blocks — huge tabular numeral, hairline above and
  below, small-caps label. Count-up on scroll via IntersectionObserver, ease-out,
  respects reduced-motion.
- **Client logos:** grayscale, uniform height 48px, grid-aligned to the same armature;
  full color on hover. Static, no carousel.
- **Forms:** underline-only inputs on `--paper`; focus = 2px `--ssi-blue` bottom
  border + label color shift. Errors use `--stamp-red` text with recovery guidance.
- **Icons:** SSI's authored 64×64 engineering schematics for service and capability content:
  square technical geometry, 2.25px strokes, ink lines, and one SSI-blue node. Familiar
  utility and social actions may retain standard symbols where recognition matters more than branding.

## Motion

One authored moment per page: the hero title-block draws itself — hairlines extend,
labels type in sequence (staggered opacity+translateY 24px, exponential ease-out,
total ≤900ms). Everything else: 150–250ms ease-out transitions on hover/focus only.
`prefers-reduced-motion`: all entrance animation off, counters render final values.

## Surfaces

- Light theme only. Dark `--ink` panels are reserved for the stat band and footer —
  they read as the steel chassis of the document.
- Photography: full-bleed in heroes only, always with a subtle blue-tinted grade
  (`linear-gradient(100deg, rgba(10,37,64,.78), rgba(7,106,187,.35))`) and grid overlay.
  Content photos sit in bordered sheets, never floating.
- Browser chrome themed: `::selection` blue-on-white, focus rings 2px `--ssi-blue`
  offset 2px, scrollbar thumb `--line`.

## Anti-patterns (banned)

Gradient text · glassmorphism · pulsing dots · colored glow shadows · side-stripe
cards · icon-heading-text card grids as page structure · kickers/eyebrows above
headings · Inter/Roboto as identity faces · animated width/height · low-contrast
gray-on-gray · carousels that move on their own.

## Provenance

Direction chosen from concept-seed roll `59a0db80` (persuade mode): assigned
"Blueprint & Steel", raised by crouwel-grid-specimen (visible grid armature) and
nixie-laboratory-counter (instrument-grade metric counters). Declined challenger
"Trackside Signage" donated horizontal momentum → kept as full-bleed angled plane
in the hero composition only. Code-led build; contract lives in each artifact's
opening comment; detector (`impeccable detect`) must return zero slop findings
before ship.

## React Prototype Implementation — 2026-09-01

The isolated `3d-company-profile/site/` prototype carries this same visual system into
Next.js App Router, React, and Tailwind CSS v4. It exports static HTML for Thai `/` and
English `/en/`, then hydrates only the navigation, walkthrough, pointer response, and
systems explorer. The blueprint grid detector advisory is an intentional documented
exception: the grid is restricted to the hero, walkthrough canvas, and engineering
diagram surfaces where it communicates the coordination-drawing concept. It is not
used behind ordinary body copy.
