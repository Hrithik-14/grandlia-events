# Grandlia Events — public website

Next.js 16 (App Router, Cache Components) · React 19 · Tailwind CSS 4 · TypeScript. Frontend only — no backend yet.

```bash
npm run dev      # http://localhost:3000
npm run build    # production build (pages and share images prerendered)
npm run lint
npm run check    # self-check for enquiry validation
```

Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://www.example.com`) before deploying; it drives canonical URLs, Open Graph, `sitemap.xml` and `robots.txt`.

## Structure

| Path | Purpose |
| --- | --- |
| `app/` | Routes: `/`, `/about`, `/services`, `/services/[slug]`, `/portfolio`, `/portfolio/[slug]`, `/clients`, `/journal`, `/journal/[slug]`, `/enquire` (`?service=` preselects), `/contact`, plus `sitemap.ts`, `robots.ts`, icons and per-page Open Graph images |
| `content/` | All editable content, typed in `content/types.ts` (shapes mirror the future Admin/API payloads; clients and partners carry `order` / `active` for re-ordering) |
| `lib/cms.ts` | The single data seam. Pages only call these async getters; swap their bodies for API `fetch()` calls later |
| `lib/enquiry.ts` | Enquiry validation + WhatsApp hand-off message (the API must re-validate) |
| `lib/og.tsx` | Branded 1200×630 share-image renderer used by the service, portfolio and journal routes |
| `components/` | `header` (floating nav + curtain menu) / `footer`, shared `sections`, `ui` primitives, and client components: `portfolio-grid` (filters), `gallery` (lightbox), `enquiry-form` |
| `public/brand/` | Logo + wordmark extracted (transparent PNG) from the supplied logo artwork |
| `public/media/grandlia/` | Grandlia's own photography (the four brand-unveiling images from Instagram) |
| `public/media/illustrative/` | Licensed demo photography by category, with `credits.json` (creator, source, licence, URL) |
| `assets/brand-source/` | Original logo artwork and business-card template (design sources, not served) |

## Media policy

Every `Media` item has `origin: "grandlia" | "illustrative"`.

- **Illustrative** images are CC0 / public-domain photographs (WordPress Photo Directory, Rawpixel, Wikimedia via Openverse). They are tagged “Illustrative” wherever shown, credited in the lightbox, disclosed in the footer, and must be replaced by Grandlia's own photography before launch.
- To replace: add the client's image under `public/media/grandlia/`, import it in `content/media.ts` with `origin: "grandlia"`, and point the service / event at it.
- **Never upscaled:** a portfolio or journal cover under 1400px wide (`isLowRes` in `lib/utils.ts`) is framed in the arch instead of filling the screen. Grandlia's current 480×640 photos are capped at 30rem wherever they appear. For full-bleed heroes, supply landscape images at least 2048px wide.
- **Focal point:** set `position` on a `Media` item (CSS `object-position`, e.g. `"50% 28%"`) when a centred crop would cut off the subject.
- **Delivery:** AVIF with WebP fallback; quality 75 for photographs under overlays, 90 only for Grandlia's small originals.

## Art direction

Each service has a `layout` in `content/services.ts`, so no two neighbouring service pages share a composition:

| Layout | Opening | Signature moments | Cover needed |
| --- | --- | --- | --- |
| `cinematic` | Full-bleed photograph, title bottom-left | Staggered pair + numbered list | Landscape, ≥ 2048px |
| `split` | Text left, full-height photograph right | Three illustrated cards (`gallery[0..2]`) | Portrait or square |
| `arch` | Centred, photograph in the brand arch | Alternating arch rows on sand | Portrait or square |
| `editorial` | Oversized title, panoramic band | Sticky photograph + large numerals | Landscape, ≥ 2048px |

## Production deployment checklist

1. Set `NEXT_PUBLIC_SITE_URL` to the live domain (canonicals, Open Graph, `sitemap.xml`, `robots.txt` all read it).
2. Replace or confirm every `TODO(client)` in `content/`. At minimum: WhatsApp number, email, studio address, map embed.
3. Swap illustrative photography for Grandlia's own (see Media policy), then remove `sample` / `demo` flags as real entries replace samples.
4. `npm run lint && npm run check && npm run build`; all must pass.
5. After deploy, open each page once (or run a crawler) so the image optimiser encodes and caches every AVIF size; first requests per size are slower.
6. Submit `sitemap.xml` in Google Search Console; sample pages stay `noindex` until replaced.
7. Enable real-user monitoring (e.g. Vercel Speed Insights) to track Core Web Vitals on real devices.

## Content status (for client review)

- **Portfolio:** one real event (the Grandlia unveiling) plus nine **sample** entries with illustrative imagery. Sample pages are `noindex`, excluded from the sitemap and labelled on the page.
- **Testimonials:** demo reviews (`demo: true`), labelled “Sample review” on the site. Replace with verified, permission-approved quotes.
- **Selected clients & brand experiences** (`content/clients.ts`): brands Grandlia has actually organised events for, each with logo, event title, category, location, photography and a portfolio link. `status` governs publication: `verified` (confirmed by Grandlia, approved by the brand) is shown; `pending` is stored but never rendered; `sample` is a labelled design placeholder. Four samples are in place now; no real brand is named or implied.
- **Collaborators** (`content/people.ts`, event and venue partners): kept separate from clients on the site and in the data. Generic sample marks (`sample: true`).
- **Testimonials:** demo reviews (`demo: true`), labelled “Sample review” on the site. Replace with verified, permission-approved quotes.
- **Journal:** six demo articles (`sample: true`), labelled “Demo article”. A category filter is worth adding once there are enough articles per category.
- **About:** founding story and team profiles are placeholders.
- **Contact:** phones from the official Instagram bio. Search `TODO(client)` in `content/` for items to confirm (WhatsApp number, email, studio address, map embed, unveiling venue).
- **Enquiry:** a three-step consultation (`enquirySteps` in `lib/enquiry.ts`) with per-step validation and a review screen; it hands off to WhatsApp and stores nothing, and the form says so. Connect to the API via `EnquiryInput` in `content/types.ts`.

## Performance notes

- Sections after the first use `content-visibility: auto` (`app/globals.css`): the browser lays out each section only as it nears the viewport. On a throttled mid-range phone this cut the homepage's median first paint by about a quarter. Content stays in the accessibility tree, tab order and find-in-page.
- Automated contrast checkers hit-test the page, so run them with sections forced visible (`* { content-visibility: visible !important }`), or off-screen text is measured against the page background instead of its section.
