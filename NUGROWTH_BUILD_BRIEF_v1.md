# Nugrowth Global LLC: Website Build Brief

Hand this file to the codebase (or coding agent) as the source of truth for v1.
Anything in `{{DOUBLE_BRACES}}` is a fact we do not have yet. Never invent a value for it. See section 3.

---

## 1. What this site is for

Nugrowth Global LLC is a new Virginia small business that sells to government buyers in two lanes:

1. **Supplies**: gloves and hand protection, fasteners and hardware, workwear and uniforms, general industrial and safety consumables.
2. **Managed janitorial services**: cleaning for schools, offices and public buildings, delivered through vetted, insured partner crews that Nugrowth manages.

Security services are **out of scope** for v1 (Virginia requires a separate business license before a firm may even solicit that work).

**The site's job is verification, not discovery.** Government buyers find vendors in SAM.gov, SBA Small Business Search and Virginia's eVA. They then open the vendor's website for about a minute to answer three questions:

1. Is this a real, registered business?
2. Does it sell exactly what I need?
3. How do I get a quote today?

Every design and content decision should make those three answers faster.

### Who visits

| Visitor | What they need in 60 seconds |
|---|---|
| Virginia state, university, school and local buyers (via eVA) | SWaM/Micro status, commodity fit, a quote path |
| Federal purchase-card holders (buys under $15,000) | Proof the firm is registered, card acceptance, fast quote |
| Contracting officers and small-business specialists | UEI, CAGE, NAICS codes, capability statement PDF |
| Prime contractors looking for small subcontractors | Lanes, certifications, a named contact |

### What they are afraid of

- A vendor that wins and then fails to deliver.
- Vague "we do everything" middlemen.
- Wasting time hunting for identifiers and contact details.

The site answers these with specificity, visible identifiers, and honesty about being a new, focused firm.

---

## 2. Positioning and voice

**One-line position:** Industrial and safety supplies and managed janitorial services for government buyers. Virginia small business.

**Voice:** plain, exact, calm. Short sentences. Name the thing sold and the buyer it is for. No hype.

Do write: "We quote within one business day." "Gloves, fasteners and workwear, sourced from authorized distributors."

Do not write: "world-class", "one-stop shop", "solutions", "trusted by agencies nationwide", "leading provider", or any claim of experience the company does not have.

**Honesty rule (non-negotiable):**

- No invented past performance, client lists, testimonials, case studies, statistics or agency logos.
- No government seals, agency emblems or anything implying endorsement.
- A certification or registration appears only when its flag in the config is `true` (section 3).
- Being new is stated plainly in the About page. A focused newcomer reads as more credible than a padded history.

---

## 3. Facts and config

Create a single source of truth, e.g. `src/config/company.ts`. All pages read from it. If a value is empty or its flag is `false`, the UI hides that row entirely. It must never render a placeholder, "pending", or a guessed value.

```ts
export const company = {
  legalName: "Nugrowth Global LLC",
  shortName: "Nugrowth Global",
  domain: "{{DOMAIN}}",              // confirm exact spelling with Keith
  email: "{{CONTACT_EMAIL}}",        // on the company domain
  phone: "{{PHONE}}",
  location: { city: "{{CITY}}", state: "VA" },   // city and state only, never a home street address
  formedYear: 2026,

  identifiers: {
    uei:  { value: "{{UEI}}",  show: false },
    cage: { value: "{{CAGE}}", show: false },
    eva:  { value: "{{EVA_VENDOR_ID}}", show: false },
  },

  registrations: {
    samActive: false,
    evaRegistered: false,
    swamCertified: false,     // Virginia SBSD
    microCertified: false,
    veteranOwned: false,      // only if Keith confirms certification and wants it shown
  },

  acceptsPurchaseCards: false, // set true once a card processor is live

  naics: [                      // confirm with the APEX Accelerator counselor before launch
    { code: "423840", label: "Industrial Supplies Merchant Wholesalers", primary: true },
    { code: "423710", label: "Hardware Merchant Wholesalers" },
    { code: "424350", label: "Clothing and Clothing Accessories Merchant Wholesalers" },
    { code: "561720", label: "Janitorial Services" },
  ],

  janitorialPartner: { named: false, name: "{{PARTNER_NAME}}" },
  capabilityStatementPdf: "/nugrowth-global-capability-statement.pdf", // hide link until file exists
};
```

---

## 4. Design direction: premium, and unlike the category

**The category default to avoid:** small government-vendor sites tend to look the same. Navy and red, waving-flag hero photo, eagle or shield icon, stock handshake, walls of acronyms, a carousel. Do none of that. Before finalizing, pull up three direct competitors (search eVA and SBA Small Business Search for the same NAICS codes in Virginia) and confirm this site shares no visual cliché with them.

**The concept: a spec sheet, beautifully set.** Buyers live in forms and data blocks. The site should feel like the best-typeset procurement document they have ever read: generous whitespace, exact alignment, real data in monospace, one confident accent. Quiet luxury, not decoration.

### Tokens

```css
:root {
  --ink:        #0F1613;   /* near-black with a green cast: text, dark sections */
  --paper:      #F6F4EE;   /* warm off-white page background */
  --surface:    #FFFFFF;
  --line:       #DAD6CB;   /* hairline rules */
  --muted:      #5C645F;   /* secondary text, 4.5:1 on paper */
  --growth:     #1E5A43;   /* primary accent: links, primary button */
  --growth-ink: #123A2B;   /* hover / pressed */
  --brass:      #A9792B;   /* sparing: small markers, focus accents, never body text */
  --radius:     6px;
  --max:        1200px;
}
```

- **Type:** display in a refined serif (Newsreader or Fraunces, weight 400 to 500, tight tracking at large sizes). UI and body in Geist Sans or Inter (16px minimum body, 1.6 line height). All codes and identifiers (UEI, CAGE, NAICS) in Geist Mono or JetBrains Mono. Self-host fonts, `font-display: swap`, subset to Latin.
- **Scale:** hero headline `clamp(2.5rem, 6vw, 4.75rem)`. Section spacing 96 to 144px desktop, 64px mobile. Build on an 8px grid.
- **Layout:** 12-column grid, asymmetric. Text blocks max 64 characters wide. Hairline rules (`1px var(--line)`) to separate sections instead of boxes and shadows.
- **Imagery:** no stock people, flags or handshakes. Use close, well-lit product and material photography (glove texture, fasteners in trays, folded workwear, a clean corridor) in a muted, consistent grade. If no real photos exist at launch, ship with typography and rules only. An image-free page done well beats a stock photo.
- **Icons:** thin-stroke line icons, one family, used rarely.
- **Motion:** minimal. 150 to 250ms ease-out on hover and focus, a subtle fade-up on first scroll into view, nothing looping. Respect `prefers-reduced-motion`.
- **Dark section:** one full-bleed `--ink` band on the home page for the Vendor Data Block, text in `--paper`.

### Signature component: the Vendor Data Block

A spec-sheet card that shows only the rows whose flags are true:

```
LEGAL NAME      Nugrowth Global LLC
UEI             XXXXXXXXXXXX        [copy]
CAGE            XXXXX               [copy]
PRIMARY NAICS   423840  Industrial Supplies Merchant Wholesalers
ALSO            423710 · 424350 · 561720
STATUS          Virginia SWaM-certified small business
PAYMENT         Government purchase cards accepted
LOCATION        {{CITY}}, Virginia
```

Labels in small caps sans, values in mono, each identifier with a one-click copy button (announce "Copied" to screen readers). It appears on Home (dark band), on the Government Buyers page, and in compact form in the footer. This is the element a buyer screenshots, so make it perfect.

---

## 5. Sitemap and page content

```
/                         Home
/supplies                 Supplies overview
/supplies/hand-protection
/supplies/fasteners-hardware
/supplies/workwear-uniforms
/janitorial-services      Managed janitorial
/government-buyers        Identifiers, codes, capability statement
/about
/request-a-quote          RFQ form
/privacy  /accessibility
```

**Header:** wordmark left; Supplies, Janitorial Services, Government Buyers, About; one primary button "Request a quote". Sticky, compact on scroll. **One call to action sitewide.**

### Home

1. **Hero.** Eyebrow: `VIRGINIA SMALL BUSINESS · GOVERNMENT SUPPLIER`. Headline: "Supplies and facility services for the people who keep public buildings running." Sub: "Nugrowth Global provides industrial and safety supplies and managed janitorial services to federal, state and local buyers." Buttons: "Request a quote" (primary), "Download capability statement" (text link, only if the PDF exists).
2. **Two lanes.** Two large panels, Supplies and Janitorial Services, each with a three-item list and a link.
3. **Vendor Data Block** on the dark band, heading "Everything you need to verify us."
4. **How buying works.** Three steps: Send the requirement → Receive a written quote within one business day → Delivery tracked to your dock.
5. **Why a focused vendor.** Three short statements, no icons needed: "Two lanes, not twenty." "Sourced from authorized distributors, with paperwork." "One accountable contact from quote to delivery."
6. **Closing CTA band** and footer.

No testimonials, logo walls or counters until real ones exist.

### Supplies (overview and three category pages)

Each category page: one-paragraph description, a clean table of typical items (item type, common specs, typical unit of issue), sourcing statement ("Supplied through authorized distributors. Manufacturer and part documentation provided on request."), relevant NAICS code in mono, and the quote button. For workwear add: "For Department of Defense requirements that call for U.S.-made textiles, tell us in your request and we will quote compliant items only."

### Janitorial services

Who it is for (schools, offices, public facilities), scope list (routine cleaning, floor care, restroom sanitation, day porter, post-event), and an honest model statement: "Nugrowth Global manages each contract directly and performs the work with vetted, insured local cleaning partners. You have one point of contact and one invoice." Show the partner's name only if `janitorialPartner.named` is true. Service area: Virginia.

### Government buyers

The verification page. Full Vendor Data Block, NAICS table, certifications (flag-driven), payment methods, capability statement download, and a direct named contact. Add a short "Small purchases" note: quotes for purchase-card buys are returned the same or next business day.

### About

Three short paragraphs: what the company does, the founder's logistics background (ask Keith for two or three concrete, true details), and that the firm was formed in 2026 and is deliberately narrow. Veteran status only if the flag is true.

### Request a quote

Fields: name, agency or organization, email, phone (optional), lane (Supplies / Janitorial), what is needed (textarea), quantity or square footage (optional), delivery location, needed-by date (optional), solicitation or reference number (optional), file upload for an RFQ document (PDF, max 10MB).

- Labels above fields, real `<label>` elements, inline validation, clear error text.
- Honeypot plus server-side rate limiting. No CAPTCHA puzzle.
- On success: confirmation page stating the one-business-day response time, plus an email to `company.email` and an auto-reply to the sender.
- Store nothing beyond what is needed to answer the request.

---

## 6. Technical requirements

**Stack:** if this repo already has a framework, use it. For a fresh build, default to Astro (static output) with Tailwind CSS and one serverless function for the form. No client-side framework is needed beyond small islands (copy button, mobile nav, form validation).

**Performance budget (mobile, mid-range device):** Lighthouse 95+ in all four categories, LCP under 2.0s, CLS under 0.05, total JS under 60KB gzipped, images as AVIF/WebP with explicit dimensions and lazy loading below the fold.

**Accessibility:** WCAG 2.2 AA throughout. Government buyers are held to Section 508, and a vendor site that meets it signals competence. Semantic landmarks, visible focus rings (use `--brass`), full keyboard operation, skip link, 4.5:1 text contrast, alt text on every meaningful image, form errors tied to fields with `aria-describedby`. Publish a short `/accessibility` statement.

**Security and privacy:** HTTPS only, HSTS, a strict Content-Security-Policy, no third-party trackers. Use privacy-respecting, cookieless analytics (Plausible or equivalent) so no cookie banner is needed. Plain-language `/privacy` page.

---

## 7. SEO and AI-search setup

Search is a supporting channel here. Target people verifying the company by name and a small set of specific buyer queries.

- **Titles and descriptions:** unique per page. Home title: "Nugrowth Global LLC | Government Supplies and Janitorial Services | Virginia Small Business".
- **Name search first:** the home page must rank for "Nugrowth Global LLC" on day one. Legal name in the `<title>`, H1 area, footer and schema.
- **Structured data (JSON-LD):** `Organization` on every page (legalName, url, email, areaServed "Virginia" and "United States", `naics` as a comma-separated string, `foundingDate`, `address` with locality and region only). `Service` on the janitorial page, `OfferCatalog` on Supplies, `BreadcrumbList` on inner pages. Add identifiers to schema only when their flags are true.
- **Identifiers as text, never in images**, so both buyers and crawlers can read and copy them.
- **Capability statement:** a real, text-based one-page PDF, linked from Home and Government Buyers, listed in the sitemap.
- **AI answer engines:** add `/llms.txt` summarizing who the company is, the two lanes, service area, codes and the quote URL. Keep each page's first paragraph a direct, quotable answer to "what does this company supply and to whom."
- **Basics:** `sitemap.xml`, `robots.txt`, canonical tags, Open Graph image (typographic, on `--ink`), clean lowercase URLs, descriptive internal link text.
- **After launch:** verify in Google Search Console and Bing Webmaster Tools, create a Google Business Profile as a service-area business, and put the site URL in the SAM.gov, SBA Small Business Search and eVA profiles. Those profile links matter more than any blog post.

No blog in v1. Add a "Recent awards" section later, fed by real wins only.

---

## 8. Build order

1. **Placeholder (day 1):** single page on the live domain with legal name, the one-line position, contact email. Indexable.
2. **Foundation:** config file, tokens, type, layout grid, header, footer, Vendor Data Block.
3. **Pages:** Home → Government Buyers → Request a quote (with working form) → Supplies set → Janitorial → About → Privacy and Accessibility.
4. **SEO layer:** metadata, JSON-LD, sitemap, robots, llms.txt, OG image.
5. **QA:** run the checklist below, then launch.
6. **As registrations land:** flip config flags; no code changes should be needed.

---

## 9. Acceptance checklist

- [ ] No `{{PLACEHOLDER}}`, "pending", lorem ipsum or invented claim renders anywhere.
- [ ] Every row of the Vendor Data Block is flag-driven and each copy button works by keyboard.
- [ ] No flags, eagles, seals, stock handshakes, carousels or agency logos.
- [ ] One primary call to action per page, always "Request a quote".
- [ ] RFQ form submits, sends both emails, rejects bots, and shows a clear confirmation.
- [ ] Lighthouse mobile 95+ across Performance, Accessibility, Best Practices, SEO.
- [ ] Passes an automated accessibility scan (axe) with zero violations, plus a manual keyboard-only pass.
- [ ] JSON-LD validates in Google's Rich Results Test.
- [ ] Site reads correctly at 360px, 768px, 1280px and 1920px widths.
- [ ] Legal name appears exactly as "Nugrowth Global LLC" in title, footer and schema.
- [ ] No home street address is published anywhere.

---

## 10. Still needed from Keith

1. Exact domain spelling and the contact email on it.
2. City to display, and a business phone number.
3. UEI and CAGE once SAM.gov is active; eVA vendor ID; SWaM/Micro certificate when issued.
4. Two or three true details about his logistics experience for the About page.
5. Whether to show veteran status, and whether he will certify it.
6. The name of the insured cleaning partner, if they agree to be named.
7. Whether a card processor is set up, so the purchase-card line can go live.
8. Any real product or facility photos. If none, v1 ships typographic.
