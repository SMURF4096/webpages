# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/vanilla JS (user decision, confirmed 2026-08-26). No build step. Existing
flat-file hosting, URLs, and SEO markup are preserved. Bootstrap 5 grid/utilities retained
as the layout foundation; legacy jQuery-era libraries are removed.

## Users

Primary users are prospective customers, project owners, consultants, contractors, and
business partners evaluating SS Integration Co., Ltd. (บริษัท เอส เอส อินทีเกรชัน จำกัด),
a Thai MEP (mechanical/electrical/plumbing) engineering contractor founded 1998. Their job:
quickly establish the company's credibility and capability, then request a quote or make
contact. Bilingual audience: Thai first, English second.

## Product Purpose

Corporate website for lead generation and trust-building. Success = a visitor understands
the service scope, believes the company is capable and established, and contacts the
company (form, phone, or LINE).

## Positioning

"Your Partner In Mechanical & Electrical Service Installation." Established in 1998,
the contractor has registration number 0115541002191, THB 50M registered capital,
six integrated engineering disciplines, and a client list spanning hospitals (Bangkok Hospital group, BNH,
Siriraj), banks, hotels, condos, and industry (Pfizer, Ansell). The mechanism a
competitor cannot copy: this specific verified track record and client roster.

## Operating Context

Thai corporate/B2B buying culture: decision-makers expect visible company facts (company
registration and capital), real client logos, and direct contact channels (phone,
LINE, Facebook). Site serves desktop-first evaluators and mobile-first site visitors.

## Capabilities and Constraints

- 5 pages × 2 languages (TH root, /en/): index, about, service, project, contact (+404)
- Static hosting; no server-side processing; forms via formsubmit.co endpoint
- Real assets on hand: client logos (img/clients/), project photos (img/projects/),
  service/hero photography (img/*.jpg), company profile PDF (output/pdf/)
- Must preserve: URLs, hreflang/canonical/OG markup, JSON-LD Organization schema,
  sitemap.xml, verified company facts only (no invented project values/dates)
- LINE link: lin.ee/ssintegration (verify official ID with owner)

## Brand Commitments

- Name: SS Integration / SSI; logo: img/SSI.svg (blue wordmark)
- Primary brand color: SSI blue #076abb (user-confirmed anchor for the redesign;
  the rest of the palette is open)
- Tagline: "Your Partner In Mechanical & Electrical Service Installation"

## Evidence on Hand

Verified client logos by sector (img/clients/{Hospital,Bank,Condo,Entertainment,Food,
Hospital,Museum,OilGas station,Resident,Restaurant,Royal,School,Tech}), project photos
(img/projects/), hero/service/about/quote photography (img/*.jpg), MD portrait (img/md.jpg),
company profile PDF. No verified project cost figures or completion dates — do not invent.

## Product Principles

1. Credibility before decoration: registration, capital, service scope, clients, and real work
   must be legible within seconds.
2. Thai-first typography quality: the display face must fully support Thai glyphs at
   display weights; English is the secondary layer.
3. One conversion path: quote request reachable from every viewport, especially mobile.
4. Progressive enhancement: pages must remain usable if JS or webfonts fail.
5. Honest content: only verifiable claims; placeholders are labeled, never shipped.

## Accessibility & Inclusion

WCAG AA contrast (4.5:1 body, 3:1 large text) — current site fails in places (detector
verified). Full Thai screen-reader compatibility (proper heading hierarchy, landmarks,
Thai lang attributes). Keyboard-navigable tabs/menus. 200% zoom tolerance.
