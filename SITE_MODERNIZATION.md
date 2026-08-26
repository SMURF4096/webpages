# Original website modernization roadmap

## Completed in the stability pass

- Removed the customer-logo project popup behavior in Thai and English.
- Made customer logos static, consistently sized reference marks.
- Corrected a global rule that unintentionally forced most page content to bold.
- Stabilized the sticky navigation so reload and scroll restoration use the same state.
- Kept the mobile logo and menu button on one row.
- Moved the full desktop navigation breakpoint to 1200px so tablet labels do not wrap.
- Changed the cookie notice from a fixed overlay to an in-flow notice that cannot cover content.
- Added a loading-screen fail-safe for delayed or unavailable optional scripts.
- Added cache-versioned CSS and JavaScript URLs to prevent old layout rules mixing with new markup.

## Recommended next phases

### 1. Consolidate the design system

The main stylesheet contains repeated mobile sections and several generations of visual
experiments. Consolidate color, type, spacing, elevation, and breakpoint tokens, then
remove superseded rules. This will make future changes predictable and reduce regressions.

### 2. Share the header and footer

Navigation and footer markup are duplicated across twelve Thai and English pages. Move
them into a small static-site template or build include so one edit updates every page.

### 3. Simplify typography and loading

The project currently requests multiple font families from more than one location. Choose
one Thai-capable body family and one restrained display family, self-host optimized WOFF2
files, and remove duplicate imports to reduce layout shift.

### 4. Optimize image delivery

Create responsive WebP/AVIF derivatives for hero, service, and project photography. Add
`srcset` and `sizes`, specify intrinsic image dimensions, and keep below-the-fold media
lazy-loaded. This will improve mobile speed more than decorative animation work.

### 5. Reduce legacy dependencies

Review jQuery, WOW, Owl Carousel, Isotope, and Lightbox page by page. Remove libraries that
no longer provide visible value and replace small behaviors with native browser features.

### 6. Accessibility and navigation

Add a consistent skip link and `<main>` landmark, verify keyboard focus states, audit Thai
and English alternative text, provide a real cookie-policy URL, and test zoom at 200%.

### 7. Content and trust

Keep the customer page focused on verified logo references. Strengthen service pages with
clear scopes, industries served, delivery process, certifications, and one consistent
contact action without exposing unverified project values or dates.

### 8. Search and bilingual structure

Add canonical URLs, Thai/English `hreflang`, per-page descriptions, social preview images,
and structured organization/contact data after final production URLs are known.

## Verification baseline

The stability pass was checked on the five core pages in both languages at 390px, 1024px,
and 1440px. All 30 combinations completed with no horizontal overflow, oversized navbar,
stuck spinner, or browser-console errors.
