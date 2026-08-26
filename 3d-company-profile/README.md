# SS Integration 3D company profile sandbox

This folder is isolated from the current static website. No parent-site file is required
by the prototype, and the existing website remains unchanged.

## Installed

- Upstream source: `scroll-world/`
- Upstream commit: `71cc36d3bb150248ae36a2c552f9cbf88802a79c`
- Repository-scoped Scroll World skill: `.agents/skills/scroll-world/`
- Development site: `site/`
- Portable runtime: `site/js/scrub-engine.js`
- License: MIT (see `scroll-world/LICENSE`)

## Current milestone

The first storyboard is implemented as an eight-scene, still-led continuous walkthrough:

1. Company
2. Design coordination
3. Electrical systems
4. Mechanical systems
5. Delivery and lifecycle
6. Selected customer references
7. Company history
8. Contact

The prototype uses sixteen custom 3D stills: one desktop and one independently composed
portrait image for each scene. Optimized WebP media totals less than 1.8 MB. Mobile does
not load or center-crop the desktop images.

Customer trademarks are kept out of the generated media. The separate HTML logo wall is
populated from customer assets already present in the original project, so it remains
sharp, accessible, and easy to update. Confirm current trademark-display permission before
publishing the reference section publicly.

## Environment status

| Requirement | Status | Purpose |
| --- | --- | --- |
| Scroll World source/runtime | Ready | Workflow and dependency-free scrub engine |
| Desktop 3D stills | Ready | Eight cohesive 3:2 WebP posters |
| Native mobile stills | Ready | Eight portrait WebP posters |
| Customer reference wall | Ready | 12 desktop / 6 legible mobile references |
| Monid CLI | Not installed | Default paid sequential-video backend |
| Higgsfield CLI | Not installed | Alternate still/video backend |
| FFmpeg / FFprobe | Not installed | Frame extraction, seam handoff, and video encoding |

No paid third-party video credits have been used. Video generation still requires a
separate backend choice, authentication, one-leg cost calibration, and approval.

## Sandbox layout

```text
3d-company-profile/
|-- .agents/skills/scroll-world/  # project-local skill installation
|-- scroll-world/                 # upstream clone for provenance and updates
|-- STORYBOARD.md                 # approved story, camera route, and art direction
`-- site/
    |-- assets/
    |   |-- clients/              # customer-logo interface assets
    |   |-- generated/            # desktop/mobile PNG masters and WebP delivery files
    |   |-- stills/               # superseded temporary posters kept for comparison
    |   `-- video/                # reserved for approved sequential clips
    |-- css/storyboard.css
    |-- js/site-config.js
    `-- js/scrub-engine.js
```

## Run locally

Serve the `site` directory with any static HTTP server, then open the printed local URL.
For example, from `3d-company-profile/site`:

```powershell
python -m http.server 4173
```

The current Codex preview was checked at 1440 × 900 and 390 × 844 with no browser-console
errors.

## Next production milestone

Approve the eight still scenes and the customer-reference list. The next stage is to
install/authenticate a video backend and FFmpeg, price one calibration leg, then request
approval before generating the eight sequential desktop clips. Still-led native mobile
remains the performance-safe default; a separate mobile video chain is optional.
