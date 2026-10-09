# SS Integration interactive company profile sandbox

This folder is an isolated React/Tailwind prototype. It does not modify or depend on the
main static website at the repository root.

## Architecture

- **Framework:** Next.js App Router with React client components
- **Styling:** Tailwind CSS 4 plus the project-specific Blueprint & Steel component layer
- **Output:** fully static export (`site/out/`)
- **Routes:** Thai `/3d-company-profile/` and English `/3d-company-profile/en/`
- **SEO:** prerendered HTML, route metadata, canonical and hreflang links, Organization
  structured data, `robots.txt`, and `sitemap.xml`
- **Media:** native desktop and mobile WebP scenes from the original storyboard

Next.js is configured with `output: "export"`. Interactive controls hydrate in the browser,
but page content, headings, metadata, and client references are already present in the
generated HTML.

## Interactive features

1. Pointer-responsive hero blueprint with a functional laminated-glass information panel
2. Eight-stage React process navigator that renders one scene image at a time
3. Previous/next stage controls plus direct keyboard-operable stage selection
4. Lightweight six-node SVG systems network without a heavy diagram-editor dependency
5. Interactive four-milestone company-history timeline with a visible Present-day systems overlay
6. Compact customer-reference browser with selectable Healthcare, Hospitality, Finance,
   Industry, Food, Culture, Telecoms, and Energy sectors for internal review
7. Compact embedded Google Maps office view with an external directions link
8. Editorial lifecycle rail, chapter numbering, view-transition language change, and scroll reveals
9. Persistent mobile phone and email actions
10. Reduced-motion fallback and a readable no-JavaScript journey summary

The process navigator replaces the earlier 6,000+ pixel sticky scroll sequence. This
reduces active scene media from eight layered pictures to one selected picture and avoids
the long compositor-heavy region that could feel frozen on some machines.

## Development

From `3d-company-profile/site`:

```powershell
npm install
npm run dev
```

Open `http://localhost:3000/3d-company-profile/` for Thai or
`http://localhost:3000/3d-company-profile/en/` for English. Do not open the generated
HTML by double-clicking it; React needs the development server (or a static server for the
built export) so its JavaScript assets can hydrate.

## Static build

```powershell
npm run build
```

Serve the generated `site/out/` directory with any ordinary static web server. The build
also injects the durable design contract into every generated HTML document and corrects
the English document language.

## Folder boundaries

```text
3d-company-profile/
|-- scroll-world/        # retained upstream source and provenance
|-- STORYBOARD.md        # original continuous-walkthrough content plan
`-- site/
    |-- app/             # Next.js routes, metadata, and Tailwind design layer
    |-- components/      # interactive React components
    |-- lib/content.js   # bilingual verified company content
    |-- public/          # deployment assets, fonts, logos, scenes, and profile PDF
    |-- scripts/         # static-output post-processing
    `-- out/             # generated static website
```

The original stills and client assets remain in `site/assets/` as source material. The
publishable copies live in `site/public/`. Confirm current permission to display each
customer trademark before a public launch. The selectable logo browser is enabled for internal
review at the project owner's request, but remains blocked from public release. Track evidence in
[`CLIENT_LOGO_RIGHTS.md`](CLIENT_LOGO_RIGHTS.md); the current release gate is **Pending**.

The project is configured for its intended `/3d-company-profile/` deployment subpath. If
production hosting changes that path, update `basePath`, `lib/paths.js`, and canonical URLs
together before deployment.
