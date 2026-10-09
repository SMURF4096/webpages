---
name: SS Integration Interactive Company Profile
description: Laminated engineering glass for a precise, bilingual building-systems profile.
colors:
  ssi-blue: "#076abb"
  ssi-navy: "#0a2540"
  daylight-white: "#ffffff"
  paper: "#f7f9fb"
  ice: "#eaf3fa"
  line: "#c9d6e2"
  steel: "#52687a"
  stamp-red: "#c8102e"
typography:
  display:
    fontFamily: "Anuphan, system-ui, sans-serif"
    fontSize: "clamp(3.3rem, 7vw, 6rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Anuphan, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 5vw, 4.7rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Anuphan, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  control: "12px"
  panel: "16px"
  pill: "999px"
spacing:
  base: "8px"
  section-min: "90px"
  section-max: "180px"
components:
  button-primary:
    backgroundColor: "{colors.ssi-blue}"
    textColor: "{colors.daylight-white}"
    rounded: "{rounded.control}"
    padding: "12px 22px"
  equipment-panel:
    backgroundColor: "rgba(7,35,59,.68)"
    textColor: "{colors.daylight-white}"
    rounded: "{rounded.panel}"
    padding: "clamp(26px, 4vw, 48px)"
---

# Design System: SS Integration Interactive Company Profile

## Overview

**Creative North Star: “Laminated Engineering Glass”**

This isolated prototype presents SSI as the coordination layer that makes a building work. Daylight white, SSI blue, navy equipment surfaces, technical routes, and precise controls create the feeling of reading an engineered system through a laminated control panel—not browsing a decorative corporate template.

Glass is functional, not atmospheric. Use translucency and blur only where a visitor is actively reading or controlling equipment-like information: the hero control plate, process console, connected-systems detail, timeline console, map plate, and fixed navigation. Ordinary content remains solid, legible, and structurally quiet.

Large chapter numerals and the four-stage lifecycle busbar provide generous editorial pauses between dense engineering subjects. Every phase label must remain fully visible inside the viewport. Their pacing may feel like luxury editorial design, but composition, type treatment, and motion must remain original rather than reproducing any reference publication.

**Key Characteristics:**

- Technical confidence with daylight clarity and quiet depth.
- Large editorial chapter markers balanced by compact, operable controls.
- Authored engineering diagrams and SVG icons rather than generic icon-library decoration.
- Interaction that reveals verified information without hiding the static narrative.

## Colors

SSI blue is the single identity anchor; navy and white create the equipment-versus-daylight contrast, with red reserved for decisive attention.

- **SSI Blue:** Primary actions, active routes, selected nodes, progress, links, and focus indication.
- **SSI Navy:** Dark equipment surfaces, footer, high-contrast copy, and diagram chassis.
- **Daylight White / Paper / Ice:** Page ground, solid reading surfaces, and cool technical state backgrounds.
- **Line / Steel:** Borders, inactive routes, dividers, and secondary text; steel text must still meet WCAG AA.
- **Stamp Red:** Quote/contact urgency or genuine error attention only; never a decorative counter-accent.

**The Functional Glass Rule.** Translucent white or navy surfaces belong only to control and equipment panels. Do not turn ordinary cards, prose sections, or every container into glass.

**The Red Restraint Rule.** Red communicates a decisive action or required attention. Blue remains the normal interaction color.

## Typography

Use **Anuphan** for Thai and Latin at every level, served from the local variable WOFF2 files with `font-display: swap`. System UI sans-serif is the fallback. Do not introduce a second display family.

- **Display:** Bold, tightly tracked, balanced hero statements; keep the measure near 13 characters where practical.
- **Headlines:** Large, compact chapter titles with generous surrounding whitespace.
- **Body:** Calm 16px reading text at 1.65 line-height; keep long copy near 54–65 characters per line.
- **Labels and data:** Semibold or bold, compact, and tabular for indices, dates, registration data, and step counts. Avoid all-caps Thai.
- **Chapter numerals:** Oversized, low-opacity, non-interactive background markers. They support hierarchy and must never reduce copy contrast.

Thai and English should retain equivalent visual hierarchy, density, and control sizing even when line breaks differ.

## Layout

The desktop frame uses a centered maximum-width sheet (`1320px`) with fluid side gutters and substantial chapter spacing. Sections alternate between editorial introductions and equipment consoles; blueprint grids are restricted to diagrams, hero media, and other engineering surfaces, never body-copy backgrounds.

The lifecycle busbar is a short architectural pause, not a marquee or content carousel. It shows Design, Install, Test, and Care as four complete phase cells; labels must wrap responsively rather than enter or leave the viewport clipped. Large chapter numerals establish sequence; they must not be copied from a luxury reference or used as a substitute for real headings.

Responsive behavior is structural:

- Collapse multi-column introductions and equipment consoles to one readable column before controls become cramped.
- Convert the custom systems flow from positioned desktop nodes to a touch-friendly grid on narrow screens; keep every node a real button with a visible selected state.
- Use mobile scene assets at `720px` and below. Keep the process controls, contact actions, and map usable without horizontal scrolling.
- Maintain at least 44px interactive targets, safe-area padding, 200% zoom tolerance, and a persistent but unobtrusive mobile contact path.

## Elevation & Depth

Depth is quiet and technical. Solid reading areas are flat; equipment panels may use a thin light border, cool translucent fill, restrained navy shadow, and blur. Photography supplies environmental depth, while SVG routes clarify system relationships.

Never use colored glow as decoration. The active network route may have a restrained blue signal glow because it communicates current system state. If `backdrop-filter` is unavailable, panels must fall back to opaque high-contrast colors.

## Shapes

The system combines softly laminated panels with precise technical internals. Major consoles use 16px corners, controls use approximately 12px, small data chips may be pills, and diagrams use square line caps or purposeful circles. Borders stay thin and cool; avoid bubbly card silhouettes or arbitrary radius changes.

Engineering and utility icons are authored SVGs with consistent view boxes, light strokes, and simple geometry. Do not add an icon package for a handful of symbols, recolor client marks, or redraw third-party logos.

## Components

### Navigation and language switch

The fixed header is a functional glass surface with a solid-color fallback. Active section state is conveyed by SSI blue and an underline, not motion alone. The mobile menu is keyboard operable, reports `aria-expanded`, closes on Escape, and preserves a direct contact action.

Thai lives at `/3d-company-profile/`; English lives at `/3d-company-profile/en/`. Same-document navigation uses the browser View Transition API when available. The transition is a brief opacity/vertical handoff and must disappear under reduced motion. The root layout defaults to `lang="th"`; the client synchronizes `document.documentElement.lang` after hydration, and the static-build postprocessor must emit `lang="en"` in English HTML so language is correct before JavaScript.

### Process navigator

Render only the active process `<picture>` and key it by scene. Do not stack or preload every large process image: the active-only approach is an intentional performance safeguard against the compositor-heavy, apparently frozen behavior of the former long sticky sequence. Provide direct stage buttons, previous/next controls, `aria-pressed`, an `aria-live` detail panel, lazy image decoding, and a readable `<noscript>` summary.

### Connected-systems flow

Keep the flow as lightweight React state plus authored SVG routes and semantic buttons. Do not replace it with `@xyflow/react` or another diagram-editor dependency unless future requirements genuinely need authoring, dragging, zooming, or arbitrary graph topology. The current six-node topology is deliberately fixed, responsive, keyboard operable, and small.

### Maps and directions

The Google Maps iframe is a supporting contact surface, uses `loading="lazy"`, has a localized title, and keeps an external “Directions” link that opens Google Maps in a new tab. Contact details must remain useful if the embed is blocked.

### Client references

The compact logo browser may be used for internal design review at the project owner's request. Its eight sector buttons reveal one fixed-size logo grid at a time so sparse categories never stretch a mark or inflate the section. Do not publish it publicly until the right to display every corresponding mark is documented in `CLIENT_LOGO_RIGHTS.md`. Preserve each mark without recoloring, redrawing, cropping, or implying endorsement.

### Systems signal and Present overlay

The connected-systems diagram uses moving dash segments and one traveling signal marker per branch to communicate live coordination. The selected route is stronger and faster, while `prefers-reduced-motion` replaces motion with the static network. The Present milestone carries “Integrated building systems” as a large outlined layer behind the readable milestone content.

### Implementation contract

This prototype is isolated under `3d-company-profile/site/` and uses React 19, Next.js App Router, Tailwind CSS 4, and `output: "export"`. Interactive controls hydrate, while primary content and SEO metadata remain statically rendered.

The deployment base is `/3d-company-profile`. Internal assets and route links must use `withBasePath()`; if hosting changes, update Next `basePath`, `lib/paths.js`, metadata/canonicals, and sitemap together. Do not hand-concatenate deployment paths.

Use npm only and commit `package-lock.json`. Never install with pnpm into the same `node_modules`, mix lockfiles, or diagnose a build against dependencies produced by a different package manager; remove the mixed install and restore with npm first.

## Do's and Don'ts

### Do:

- **Do** preserve the SSI white/blue/navy/red hierarchy and Anuphan’s Thai/Latin parity.
- **Do** keep controls semantic, keyboard reachable, visibly focused, and understandable without color alone.
- **Do** provide useful static HTML, localized metadata, correct document language, and no-JavaScript fallbacks where interaction hides detail.
- **Do** disable scroll reveals, route drawing, parallax, rail movement, smooth scrolling, and language-transition animation for `prefers-reduced-motion: reduce`.
- **Do** test desktop, narrow mobile, coarse pointer, keyboard navigation, 200% zoom, missing backdrop blur, and both languages before release.

### Don't:

- **Don't** spread glassmorphism across ordinary content or add decorative blur, glow, or transparency.
- **Don't** copy a luxury editorial composition; borrow only the durable idea of pacing through scale, whitespace, and chapter sequence.
- **Don't** layer all process images, add a heavy graph library, or introduce interaction that compromises the static export.
- **Don't** bypass `withBasePath()`, mix npm and pnpm installs, publish unlicensed client logos, or use a moving text treatment that clips lifecycle labels.
- **Don't** rely on animation, hover, pointer precision, or JavaScript as the only way to access essential information.
