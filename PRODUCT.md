# Product

<!-- impeccable:product-schema 1 -->

Source of truth: `NUGROWTH_BUILD_BRIEF.md` (v2) as amended by `NUGROWTH_UPDATE_v3.md` (service-contractor pivot, November 27, 2026). v1 is history only.

## Platform

web

## Stack

Astro (static output) with Tailwind CSS, deployed on Vercel at nugrowthglobal.com. One Vercel function (`/api/quote`) handles the quote form and sends mail through Resend. The capability statement PDF is printed from a config-driven page with headless Chrome (`npm run pdf`). Confirmed by the user.

## Users

Government buyers who found Nugrowth Global in SAM.gov, SBA Small Business Search or Virginia eVA and open the site for about a minute to verify it:

- Virginia state, university, school and local buyers (via eVA): SWaM/Micro status, NIGP commodity fit, a quote path.
- Federal purchase-card holders (buys under $15,000): proof of registration, card acceptance, a fast quote.
- Contracting officers and small-business specialists: UEI, CAGE, NAICS and PSC codes, capability statement PDF.
- Prime contractors looking for small suppliers: product lanes, certifications, a named contact.

Their fears: a vendor that wins and fails to deliver; vague "we do everything" middlemen; hunting for identifiers and contact details.

## Product Purpose

Nugrowth Global LLC is a minority-owned Virginia small business (formed November 2026, Glen Allen) providing courier logistics and facility support services to federal, state, local and healthcare agencies: scheduled courier and medical supply logistics (NAICS 492110), local messenger and same-day delivery (492210), and commercial and government custodial services (561720).

Success: in under a minute a buyer knows (1) this is a real, registered business, (2) it provides exactly the service they need, (3) how to get a quote today.

## Positioning

Reliable courier logistics and facility support services for public agencies and healthcare systems. Two service lines, run directly; documented work on every run and shift; one accountable contact.

## Operating Context

Buyers arrive from procurement databases, scan for identifiers and codes, copy UEI/CAGE/NAICS/PSC/NIGP into forms, download a capability statement, and send an RFQ.

## Capabilities and Constraints

- All company facts live in `src/config/company.ts`. Empty values and false flags hide their rows everywhere; nothing renders a placeholder, "pending" or a guess.
- PSC and NIGP codes come from Keith's registrations (`codesVerified: true`).
- The only domain and email shown are on nugrowthglobal.com.
- Open facts from Keith: contact email, phone, contact name, city, original logo vector (optional), final primary NAICS, verified PSC/NIGP, UEI, CAGE, eVA vendor ID, certifications, founder details, veteran status, card processor, product photos.
- No home street address anywhere; city and state only.
- RFQ form: honeypot plus server-side rate limiting, no CAPTCHA; store nothing beyond what is needed to answer. Attachments capped at 4 MB by Vercel's request limit (the brief asks for 10 MB).
- No third-party trackers; cookieless analytics only.

## Brand Commitments

- Legal name exactly "Nugrowth Global LLC"; short name "Nugrowth Global"; wordmark reads "NUGROWTH GLOBAL".
- Logo: an "N" monogram with a rising arrow, in navy (#1A2D4D) and gold (#C6A24E), redrawn as SVG from the logo PNG at the user's request (`tools/brand.mjs`, `public/brand/`). Swap in Keith's original vector if he supplies one.
- Palette follows the logo: navy and gold, restrained. No red, no flags, no gradients, no decorative corner shapes.
- Voice: plain, exact, calm. Banned: "trusted provider", "world-class", "one-stop shop", "solutions", "comprehensive", "leading".
- One call to action sitewide: "Request a quote".

## Evidence on Hand

None yet. No past performance, clients, testimonials, case studies, statistics, logos, product photos. Never fabricate any of these. No government seals or agency emblems.

## Product Principles

1. Verification first: identifiers, codes and contact are never more than one click away.
2. Specificity over breadth: name the item, the spec, the unit of issue.
3. Honesty as credibility: being new is stated plainly; nothing is padded.
4. Config-driven truth: the site and the capability statement read the same file; flipping a flag is how they grow.

## Accessibility & Inclusion

WCAG 2.2 AA throughout (Section 508). Focus rings navy on paper and gold on navy, full keyboard operation, skip link, 4.5:1 text contrast, gold never as body text on light backgrounds, form errors tied to fields, reduced motion respected, published `/accessibility` statement.
