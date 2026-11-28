# Nugrowth Global LLC website

Astro static site for nugrowthglobal.com, with one Vercel function for the quote form and a capability statement PDF built from the same config. Source of truth: `NUGROWTH_BUILD_BRIEF.md` (v2).

## Run

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run pdf       # build, then print the capability statement to public/nugrowth-global-capability-statement.pdf
```

The quote form posts to `/api/quote` (`api/quote.ts`), which only runs on Vercel (or `vercel dev`).

## Update company facts

Every fact lives in `src/config/company.ts`, and both the site and the capability statement read it. An empty value or a `false` flag hides that row everywhere. As facts arrive, fill the value and flip the flag:

| When this happens | Change in `company.ts` |
|---|---|
| Contact email, phone, name, city | `email` (must be @nugrowthglobal.com or it stays hidden), `phone`, `contact.name`, `location.city` |
| Keith sends his original logo vector | replace `public/brand/nugrowth-mark.svg` and `nugrowth-mark-on-navy.svg` (or edit `tools/brand.mjs` and run `node tools/brand.mjs`), then re-render the icons |
| Primary NAICS confirmed | reorder `naics` / move `primary: true` so it matches SAM.gov |
| PSC and NIGP verified | correct `psc` and `nigp`, then `codesVerified: true` |
| SAM.gov active | `identifiers.uei`, `identifiers.cage` (`value` + `show: true`), `registrations.samActive` |
| eVA registered | `identifiers.eva`, `registrations.evaRegistered` |
| SWaM / Micro certified | `registrations.swamCertified`, `registrations.microCertified` |
| Card processor live | `acceptsPurchaseCards: true` |
| Founder details | `founder.name`, `founder.background` (2 to 3 true sentences) |
| Capability statement ready | run `npm run pdf`, review it, set `capabilityStatement.available: true`, redeploy |
| Profiles live | `profiles` (SAM.gov, SBA, eVA, Google Business Profile URLs become schema `sameAs` links) |
| Search consoles | `verification.google`, `verification.bing` |

Supply categories and item tables: `src/data/supplies.ts`. FAQs and standards: `src/data/faq.ts`.

## Capability statement

`src/pages/print/capability-statement.astro` is a one-page US Letter layout built from the config. `npm run pdf` prints it to a text-based PDF with headless Chrome (set `CHROME_PATH` if Chrome is not found). The print page is noindex and blocked in robots.txt. Links to the PDF stay hidden until `capabilityStatement.available` is true.

## Deploy (Vercel)

1. Import the repo in Vercel (framework preset: Astro) and add the domain nugrowthglobal.com. `vercel.json` redirects www to the bare domain and old v1 URLs to their v2 pages.
2. Set environment variables (see `.env.example`): `RESEND_API_KEY`, `QUOTE_FROM_EMAIL` (a sender verified in Resend on nugrowthglobal.com), `QUOTE_TO_EMAIL`. Optional: `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for rate limiting that holds across function instances.
3. Security headers (HSTS, strict CSP) are in `vercel.json`. All scripts are external files, so the CSP needs no `unsafe-inline`.

## SEO after launch

- Verify in Google Search Console and Bing Webmaster Tools (paste tokens into `verification`), then submit `/sitemap.xml`.
- Google Business Profile as a service-area business.
- Put https://nugrowthglobal.com in the SAM.gov, SBA Small Business Search and eVA profiles, then add the profile URLs to `profiles`.
- Check pages in Google's Rich Results Test: Organization, WebSite and WebPage on every page; BreadcrumbList on inner pages; OfferCatalog and FAQPage on supplies pages; FAQPage on Government Buyers.

## Notes

- RFQ uploads are capped at 4 MB because Vercel functions accept at most 4.5 MB per request. The brief asks for 10 MB; that needs direct uploads to storage (for example Vercel Blob client uploads).
- The logo mark is redrawn as SVG from the client's logo PNG by `tools/brand.mjs` (writes `public/brand/*.svg`, `public/favicon.svg` and `tools/icon.html`). `public/og.png`, `logo.png`, `apple-touch-icon.png` and `favicon-32.png` are rendered from `tools/og.html` and `tools/icon.html` with headless Chrome.
- Developer credit: "Site by Robert Van Liew" (robertvanliew.com) in the footer, and as `creator` in the WebSite schema.
- Fonts (Newsreader, Geist, Geist Mono; SIL OFL) are self-hosted Latin subsets in `public/fonts/`.

## Share images, item pages and search pings

- `npm run og` regenerates one 1200x630 share image per page into `public/og/` from the site data (run it after adding or renaming pages). Each page uses its own image automatically; anything without one falls back to `public/og.png`.
- Item buying guides live in `src/data/items.ts` and render at `/supplies/<category>/<item>`. Add an entry, run `npm run og`, and the page, sitemap entry, `llms.txt` line and category link appear on the next build. Keep every fact general product knowledge, never a claim about the company.
- `npm run indexnow` tells Bing and other IndexNow engines to recrawl every URL in the live sitemap (Bing feeds ChatGPT search and Copilot). Run it after deploys that add or change pages. The key file is in `public/`.
