# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: couples and their families planning a luxury wedding, in Kerala or at a destination in India or abroad. They are making a high-value, once-in-a-lifetime decision, usually together with relatives, and need to trust the team before they enquire.

Secondary, served to the same standard: hosts of live entertainment (DJ nights, concerts, Malayalam music shows), companies and brands (conferences, galas, product launches, car reveals), and hosts of private celebrations (birthdays, anniversaries, surprises). Grandlia Rentals visitors are planning their own event and need pieces (stages, furniture, décor, lighting).

## Product Purpose

The public website of Grandlia Events, a luxury event-management house. It presents the twelve services in four families (Weddings; Entertainment & Live; Corporate & Brand; Celebrations), proves the work through previous events, testimonials and the journal, and turns a visitor into a conversation with the team.

Success is a qualified enquiry: a completed three-step consultation handed to WhatsApp, a call, or a WhatsApp message. Grandlia Rentals (`/rentals`, own header and footer, opened in a new tab) does the same for rental requests.

## Positioning

- One team, end to end: design, production and hospitality under one dedicated team, from the first conversation to the final farewell.
- Kerala roots, global reach: a Kerala-based house that carries the same standard to destinations across India and worldwide.

## Operating Context

- Enquiries leave the site through WhatsApp (pre-written message after the visitor reviews their details) or a phone call. Nothing is submitted to or stored by the website yet.
- Instagram (@grandlia_events) is the brand's established channel; the official bio supplies the brand promise.
- Content lives in typed files under `content/` and reaches pages only through `lib/cms.ts`, which is written to become API calls for a future admin.
- The site is at client-trial (staging) stage: `robots.txt` blocks indexing until `NEXT_PUBLIC_SITE_URL` is set and `ALLOW_INDEXING=true`.

## Capabilities and Constraints

- Next.js 16 App Router, React 19, Tailwind CSS 4 (CSS-first tokens in `app/globals.css`), TypeScript. Frontend only: no backend, database, login or admin. Per `AGENTS.md`, read the bundled Next.js docs before writing Next-specific code.
- Routes: home, about, services index and 12 service pages, portfolio index and 11 event pages, testimonials, journal and 6 articles, contact (with `?service=` preselection), rentals, privacy, terms, branded 404. `/enquire` redirects to `/contact`.
- Terminology: "Grandlia Events" (the event house), "Grandlia Rentals" (the rentals sub-brand), "service families", "Previous Events" (the portfolio).
- Open facts awaiting Grandlia (`TODO(client)` in `content/`): which number is on WhatsApp, official email, studio address, map, registered business name for Rentals, approved legal text.

## Brand Commitments

- Names: Grandlia Events; Grandlia Rentals. Logos in `public/brand/`, extracted from the supplied artwork (originals in `assets/brand-source/`).
- Brand promise (official Instagram bio): "We are here to make your celebrations as beautiful as your dream." Positioning line: "Luxury Event Management · India & Worldwide."
- Redesign mandate (stated by the owner, December 2026): a full redesign of every route as a luxury editorial event-agency site, built on the real brand (name, logo, brand promise). Changes to core brand colours or typography must be documented and justified. Routes, forms, WhatsApp and phone links, SEO metadata and structured data are preserved.
- Visual direction (chosen December 2026, after three direction rounds): the cinematic luxury event-agency standard executed at top craft. Photography leads and the design recedes; no concept metaphors (house, programme, invitation, film credits were all declined). The craft bar is Shaadi Squad, Colin Cowie Lifestyle and Aman: references for quality, not designs to copy.
- Copy: may be rewritten or tightened in Grandlia's voice to suit new layouts, without adding facts, numbers or claims. The brand promise and service names stay as they are.
- Media policy (`README.md`): the existing licensed stock may stay as stand-ins, tagged and disclosed as illustrative, until Grandlia supplies its own photography; images are never upscaled beyond their native size.
- Sample content (10 sample events, 3 sample testimonials, 6 demo articles) is hidden in production until real material replaces it; it may be used in development to build and test layouts.

## Evidence on Hand

In the repository today:

- Grandlia's own photography: four 480×640 photos of the brand unveiling (`public/media/grandlia/`).
- One real event: The Grandlia Unveiling (`content/events.ts`, the featured entry).
- Real contact channels: +91 99463 85099, +91 80890 86715, WhatsApp, Instagram @grandlia_events.

Confirmed to exist but not yet supplied to the repository: more of Grandlia's own event photography, genuine client testimonials (to be published with permission), and real past events for the portfolio.

Placeholders that must never be presented as real: 10 sample portfolio events, 3 sample testimonials, 6 demo journal articles, 51 licensed CC0 stock photos and 1 stock film (`public/media/illustrative/`, credited in `credits.json`). Not yet available and not to be invented: email, studio address, map, founder and team details, client brand names or logos, numbers or credentials, prices.

## Product Principles

1. Proof over promise: real work, real people and real reviews carry the sale; samples and stock stay labelled until Grandlia's own replace them.
2. The wedding family's journey comes first: decisions favour the couple and relatives deciding together; the other families follow the same standard.
3. Always one conversation away: every page leads to a human conversation with the team.
4. Honest absence over filler: where real content does not exist yet, a page says less rather than showing invented material.

## Accessibility & Inclusion

No formal standard has been confirmed. The current build already targets WCAG AA contrast in its colour tokens, keeps a skip link, visible focus and keyboard-reachable menus, and honours reduced-motion settings; future work should not regress these.
