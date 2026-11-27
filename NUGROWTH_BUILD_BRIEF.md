# Nugrowth Global LLC: Website Build Brief (v2)

Hand this file to the codebase (or coding agent) as the source of truth for v1 of **nugrowthglobal.com**.
Anything in `{{DOUBLE_BRACES}}` is a fact we do not have yet. Never invent a value for it. See section 3.

**Changed in v2:** lead lane is now maintenance and facility supplies; palette follows the company's navy and gold logo; the config carries NAICS, PSC and NIGP codes; a capability statement spec is added (section 8).

---

## 1. What this site is for

Nugrowth Global LLC is a new Virginia small business that resells **maintenance and facility supplies** to government buyers:

1. **Hardware and fasteners**: bolts, screws, nuts, washers, anchors, hand and power tools, general hardware.
2. **Safety gear and PPE**: gloves, eye and hearing protection, first-aid and safety supplies, portable lighting.
3. **Workwear and uniforms**: work and duty uniforms, protective apparel.
4. **Janitorial and paper supplies**: cleaning supplies, liners, towels, tissue, disposable paper products.

One sentence a buyer can repeat: *"They supply what keeps a public building maintained, stocked and safe."*

**Out of scope for v1 (parked, not shown anywhere on the site):** janitorial services, medical equipment, courier and patient transportation, IT and cybersecurity, security services. Each needs a supplier, license or certification the company does not have yet. Adding one later should be a config and content change, not a redesign.

**The site's job is verification, not discovery.** Government buyers find vendors in SAM.gov, SBA Small Business Search and Virginia's eVA. They then open the vendor's website for about a minute to answer three questions:

1. Is this a real, registered business?
2. Does it sell exactly what I need?
3. How do I get a quote today?

Every design and content decision should make those three answers faster.

### Who visits

| Visitor | What they need in 60 seconds |
|---|---|
| Virginia state, university, school and local buyers (via eVA) | SWaM/Micro status, NIGP commodity fit, a quote path |
| Federal purchase-card holders (buys under $15,000) | Proof the firm is registered, card acceptance, fast quote |
| Contracting officers and small-business specialists | UEI, CAGE, NAICS and PSC codes, capability statement PDF |
| Prime contractors looking for small suppliers | Product lanes, certifications, a named contact |

### What they are afraid of

- A vendor that wins and then fails to deliver.
- Vague "we do everything" middlemen.
- Wasting time hunting for identifiers and contact details.

The site answers these with specificity, visible identifiers, and honesty about being a new, focused firm.

---

## 2. Positioning and voice

**One-line position:** Maintenance and facility supplies for government buyers. Virginia small business.

**Voice:** plain, exact, calm. Short sentences. Name the thing sold and the buyer it is for. No hype.

Do write: "We quote within one business day." "Fasteners, safety gear and janitorial supplies, sourced from authorized distributors."

Do not write: "trusted provider", "world-class", "one-stop shop", "solutions", "comprehensive", "leading", or any claim of experience the company does not have.

**Honesty rule (non-negotiable):**

- No invented past performance, client lists, testimonials, case studies, statistics or agency logos.
- No government seals, agency emblems or anything implying endorsement.
- A certification, registration or code appears only when its flag in the config allows it (section 3).
- Being new is stated plainly on the About page. A focused newcomer reads as more credible than a padded history.

---

## 3. Facts and config

Create a single source of truth, e.g. `src/config/company.ts`. All pages read from it. If a value is empty or its flag is `false`, the UI hides that row entirely. It must never render a placeholder, "pending", or a guessed value.

```ts
export const company = {
  legalName: "Nugrowth Global LLC",
  shortName: "Nugrowth Global",
  domain: "nugrowthglobal.com",
  email: "{{CONTACT_EMAIL}}",        // must be on nugrowthglobal.com
  phone: "{{PHONE}}",
  contactName: "{{CONTACT_NAME}}",
  location: { city: "{{CITY}}", state: "VA" },   // city and state only, never a home street address
  formedYear: 2026,

  identifiers: {
    uei:  { value: "{{UEI}}",  show: false },    // UEI, not DUNS. DUNS is no longer used by SAM.gov.
    cage: { value: "{{CAGE}}", show: false },
    eva:  { value: "{{EVA_VENDOR_ID}}", show: false },
  },

  registrations: {
    samActive: false,
    evaRegistered: false,
    swamCertified: false,     // Virginia SBSD: small / minority-owned
    microCertified: false,
    veteranOwned: false,      // only if certified and Keith wants it shown
  },

  acceptsPurchaseCards: false, // set true once a card processor is live

  // Keith must confirm the primary code before launch. It must match SAM.gov.
  naics: [
    { code: "423840", label: "Industrial Supplies Merchant Wholesalers", primary: true },
    { code: "423710", label: "Hardware Merchant Wholesalers" },
    { code: "423850", label: "Service Establishment Equipment and Supplies Merchant Wholesalers" },
    { code: "424130", label: "Industrial and Personal Service Paper Merchant Wholesalers" },
    { code: "424350", label: "Clothing and Clothing Accessories Merchant Wholesalers" },
    { code: "423990", label: "Other Miscellaneous Durable Goods Merchant Wholesalers" },
  ],

  // PSC and NIGP came from Keith's draft code bank and are UNVERIFIED.
  // Check each against the federal PSC manual and eVA's commodity code lookup,
  // then set codesVerified to true. Until then the PSC and NIGP tables do not render.
  codesVerified: false,
  psc: [
    { code: "5305", label: "Screws" },
    { code: "5306", label: "Bolts" },
    { code: "5310", label: "Nuts and Washers" },
    { code: "6230", label: "Electric Portable and Hand Lighting Equipment" },
    { code: "8415", label: "Clothing, Special Purpose" },
    { code: "8540", label: "Toiletry Paper Products" },
  ],
  nigp: [
    { code: "320-00", label: "Fasteners: Bolts, Nuts, Pins, Rivets, Screws" },
    { code: "345-00", label: "First Aid and Safety Equipment and Supplies" },
    { code: "445-00", label: "Hand Tools, Accessories and Supplies" },
    { code: "450-00", label: "Hardware and Related Items" },
    { code: "200-00", label: "Clothing: Uniform, Weather and Work Related" },
    { code: "485-00", label: "Janitorial Supplies, General Line" },
    { code: "640-00", label: "Paper and Plastic Products, Disposable" },
  ],

  capabilityStatementPdf: "/nugrowth-global-capability-statement.pdf", // hide link until file exists
};
```

Do not add codes for the parked lanes (medical, transportation, IT, janitorial services) to the site config, even if they are registered in SAM.gov.

---

## 4. Design direction: premium, and unlike the category

The company already has a logo: an "N" monogram with a rising arrow, in navy and gold. The site and the capability statement PDF must share that identity.

**The category default to avoid:** small government-vendor sites tend to look the same. Navy and red, waving-flag hero photo, eagle or shield icon, stock handshake, walls of acronyms, a carousel. Navy is in this brand, so the difference has to come from restraint: no red, no flags, no gradients, no decorative corner shapes or tech-style line borders, gold used sparingly. Before finalizing, pull up three direct competitors (search eVA and SBA Small Business Search for the same NAICS codes in Virginia) and confirm this site shares no visual cliché with them.

**The concept: a spec sheet, beautifully set.** Buyers live in forms and data blocks. The site should feel like the best-typeset procurement document they have ever read: generous whitespace, exact alignment, real data in monospace, one confident accent. Quiet, not decorated.

### Tokens

Sample the exact navy and gold from the supplied logo file and replace the two starred values.

```css
:root {
  --navy:       #14233F;   /* * brand navy: dark sections, headings, primary button */
  --navy-deep:  #0C172B;   /* hover / pressed, footer */
  --gold:       #B8963E;   /* * brand gold: rules, markers, focus rings, icons. Never body text on light. */
  --gold-ink:   #7A5F1E;   /* gold dark enough for small text on paper (4.5:1+) */
  --paper:      #F7F6F2;   /* warm off-white page background */
  --surface:    #FFFFFF;
  --ink:        #1A1F29;   /* body text */
  --muted:      #5A6270;   /* secondary text, 4.5:1 on paper */
  --line:       #DCD9D0;   /* hairline rules */
  --radius:     6px;
  --max:        1200px;
}
```

- **Contrast rule:** gold text is allowed only on navy (large or bold) or as `--gold-ink` on paper. Check every pairing against WCAG AA.
- **Type:** display in a refined serif (Newsreader or Fraunces, weight 400 to 500, tight tracking at large sizes). UI and body in Geist Sans or Inter (16px minimum body, 1.6 line height). All codes and identifiers in Geist Mono or JetBrains Mono. Self-host fonts, `font-display: swap`, Latin subset.
- **Scale:** hero headline `clamp(2.5rem, 6vw, 4.75rem)`. Section spacing 96 to 144px desktop, 64px mobile. 8px grid.
- **Layout:** 12-column grid, asymmetric. Text blocks max 64 characters wide. Hairline rules to separate sections instead of boxes and shadows.
- **Logo:** use a vector file (SVG) from Keith. Do not crop the logo out of the capability statement image. Provide a navy-on-paper version and a paper-and-gold-on-navy version. Wordmark reads "NUGROWTH GLOBAL".
- **Imagery:** no stock people, flags or handshakes. Close, well-lit product photography (fasteners in trays, glove texture, folded workwear, stacked paper goods) in one muted grade. If no real photos exist at launch, ship typographic. An image-free page done well beats a stock photo.
- **Icons:** thin-stroke line icons, one family, used rarely.
- **Motion:** 150 to 250ms ease-out on hover and focus, a subtle fade-up on first scroll into view, nothing looping. Respect `prefers-reduced-motion`.
- **Dark section:** one full-bleed `--navy` band on the home page for the Vendor Data Block, text in `--paper`, labels in `--gold`.

### Signature component: the Vendor Data Block

A spec-sheet card that shows only the rows whose flags allow it:

```
LEGAL NAME      Nugrowth Global LLC
UEI             XXXXXXXXXXXX        [copy]
CAGE            XXXXX               [copy]
PRIMARY NAICS   423840  Industrial Supplies Merchant Wholesalers
ALSO            423710 · 423850 · 424130 · 424350 · 423990
STATUS          Virginia SWaM-certified small business
PAYMENT         Government purchase cards accepted
LOCATION        {{CITY}}, Virginia
```

Labels in small caps sans, values in mono, each identifier with a one-click copy button (announce "Copied" to screen readers). It appears on Home (navy band), on the Government Buyers page, and in compact form in the footer. This is the element a buyer screenshots, so make it perfect.

---

## 5. Sitemap and page content

```
/                              Home
/supplies                      Supplies overview
/supplies/hardware-fasteners
/supplies/safety-ppe
/supplies/workwear-uniforms
/supplies/janitorial-paper
/government-buyers             Identifiers, codes, capability statement
/about
/request-a-quote               RFQ form
/privacy  /accessibility
```

**Header:** logo left; Supplies, Government Buyers, About; one primary button "Request a quote". Sticky, compact on scroll. **One call to action sitewide.**

### Home

1. **Hero.** Eyebrow: `VIRGINIA SMALL BUSINESS · GOVERNMENT SUPPLIER`. Headline: "Maintenance and facility supplies for the people who keep public buildings running." Sub: "Nugrowth Global supplies hardware, safety gear, workwear and janitorial products to federal, state and local buyers." Buttons: "Request a quote" (primary), "Download capability statement" (text link, only if the PDF exists).
2. **Four categories.** A 2×2 grid of the supply categories, each with three example items and a link.
3. **Vendor Data Block** on the navy band, heading "Everything you need to verify us."
4. **How buying works.** Three steps: Send the requirement → Receive a written quote within one business day → Delivery tracked to your dock.
5. **Why a focused vendor.** Three short statements: "One lane, done properly." "Sourced from authorized distributors, with paperwork." "One accountable contact from quote to delivery."
6. **Closing CTA band** and footer.

No testimonials, logo walls or counters until real ones exist.

### Supplies (overview and four category pages)

Each category page: one-paragraph description, a clean table of typical items (item type, common specs, typical unit of issue), sourcing statement ("Supplied through authorized distributors. Manufacturer and part documentation provided on request."), the matching NAICS code in mono (plus PSC and NIGP when `codesVerified` is true), and the quote button.

On workwear and uniforms add: "For Department of Defense requirements that call for U.S.-made textiles, tell us in your request and we will quote compliant items only."

### Government buyers

The verification page. Full Vendor Data Block, a three-tab or three-table code reference (NAICS always; PSC and NIGP only when verified), certifications (flag-driven), payment methods, capability statement download, and the named contact. Add a "Small purchases" note: quotes for purchase-card buys are returned the same or next business day.

### About

Three short paragraphs: what the company supplies, the founder's logistics background (two or three concrete, true details from Keith), and that the firm was formed in 2026 and is deliberately narrow. Veteran status only if the flag is true.

### Request a quote

Fields: name, agency or organization, email, phone (optional), category (the four supply categories plus "Other"), what is needed (textarea), quantity (optional), delivery location, needed-by date (optional), solicitation or reference number (optional), file upload for an RFQ document (PDF, max 10MB).

- Labels above fields, real `<label>` elements, inline validation, clear error text.
- Honeypot plus server-side rate limiting. No CAPTCHA puzzle.
- On success: confirmation page stating the one-business-day response time, an email to `company.email`, and an auto-reply to the sender.
- Store nothing beyond what is needed to answer the request.

---

## 6. Technical requirements

**Stack:** if this repo already has a framework, use it. For a fresh build, default to Astro (static output) with Tailwind CSS and one serverless function for the form. No client-side framework is needed beyond small islands (copy button, mobile nav, form validation).

**Performance budget (mobile, mid-range device):** Lighthouse 95+ in all four categories, LCP under 2.0s, CLS under 0.05, total JS under 60KB gzipped, images as AVIF/WebP with explicit dimensions and lazy loading below the fold.

**Accessibility:** WCAG 2.2 AA throughout. Government buyers are held to Section 508, and a vendor site that meets it signals competence. Semantic landmarks, visible focus rings (`--gold` on navy, `--navy` on paper), full keyboard operation, skip link, 4.5:1 text contrast, alt text on every meaningful image, form errors tied to fields with `aria-describedby`. Publish a short `/accessibility` statement.

**Security and privacy:** HTTPS only, HSTS, a strict Content-Security-Policy, no third-party trackers. Use cookieless analytics (Plausible or equivalent) so no cookie banner is needed. Plain-language `/privacy` page.

---

## 7. SEO and AI-search setup

Search is a supporting channel here. Target people verifying the company by name and a small set of specific buyer queries.

- **Titles and descriptions:** unique per page. Home title: "Nugrowth Global LLC | Maintenance and Facility Supplies for Government | Virginia Small Business".
- **Name search first:** the home page must rank for "Nugrowth Global LLC" on day one. Legal name in the `<title>`, hero area, footer and schema.
- **Structured data (JSON-LD):** `Organization` on every page (legalName, url, email, areaServed "Virginia" and "United States", `naics` as a comma-separated string, `foundingDate`, `address` with locality and region only). `OfferCatalog` on Supplies with one `Offer` group per category. `BreadcrumbList` on inner pages. Add identifiers to schema only when their flags are true.
- **Identifiers and codes as text, never in images**, so buyers and crawlers can read and copy them.
- **Capability statement:** a real, text-based one-page PDF (section 8), linked from Home and Government Buyers, listed in the sitemap.
- **AI answer engines:** add `/llms.txt` summarizing who the company is, the four supply categories, service area, codes and the quote URL. Make each page's first paragraph a direct, quotable answer to "what does this company supply and to whom."
- **Basics:** `sitemap.xml`, `robots.txt`, canonical tags, Open Graph image (logo and position line on navy), clean lowercase URLs, descriptive internal link text.
- **After launch:** verify in Google Search Console and Bing Webmaster Tools, create a Google Business Profile as a service-area business, and put https://nugrowthglobal.com in the SAM.gov, SBA Small Business Search and eVA profiles. Those profile links matter more than any blog post.

No blog in v1. Add a "Recent awards" section later, fed by real wins only.

---

## 8. Capability statement PDF

Keith's current draft is a tall image with placeholder contact details. Rebuild it to match the site.

- **Format:** US Letter, portrait, one page, exported as a text-based PDF (selectable text, embedded fonts, under 1MB). Not an image.
- **Header:** logo, "Nugrowth Global LLC", "Capability Statement", the one-line position.
- **Sections, in this order:**
  1. **Core competencies**: the four supply categories, one line each.
  2. **Differentiators**: three points (focused lane; authorized-distributor sourcing with documentation; one accountable contact and one-business-day quotes).
  3. **Experience**: the founder's logistics background. Replace with "Past performance" once there are real awards.
  4. **Company data**: legal name, UEI, CAGE, primary and secondary NAICS, PSC and NIGP if verified, certifications, purchase cards accepted. Flag-driven, same as the site.
  5. **Contact**: named contact, email on nugrowthglobal.com, phone, city and state, https://nugrowthglobal.com.
- **Remove from the draft:** the DUNS field, "trusted provider", "commercial and industrial sectors", the 123 Industrial Way address, the 555 phone number, nugrowth.com, and the decorative corner shapes.
- Ideally generate the PDF from the same config so the site and the statement can never disagree.

---

## 9. Build order

1. **Placeholder (day 1):** single page on nugrowthglobal.com with the logo, legal name, one-line position and contact email. Indexable.
2. **Foundation:** config file, tokens, type, layout grid, header, footer, Vendor Data Block.
3. **Pages:** Home → Government Buyers → Request a quote (with working form) → Supplies set → About → Privacy and Accessibility.
4. **Capability statement PDF.**
5. **SEO layer:** metadata, JSON-LD, sitemap, robots, llms.txt, OG image.
6. **QA:** run the checklist below, then launch.
7. **As registrations land:** flip config flags; no code changes should be needed.

---

## 10. Acceptance checklist

- [ ] No `{{PLACEHOLDER}}`, "pending", lorem ipsum or invented claim renders anywhere.
- [ ] Every row of the Vendor Data Block is flag-driven and each copy button works by keyboard.
- [ ] PSC and NIGP tables are hidden while `codesVerified` is false.
- [ ] No parked lane (medical, transportation, IT, janitorial services, security) is mentioned anywhere.
- [ ] No flags, eagles, seals, stock handshakes, carousels, gradients or agency logos.
- [ ] Gold never appears as body text on a light background; all text pairings pass WCAG AA.
- [ ] One primary call to action per page, always "Request a quote".
- [ ] RFQ form submits, sends both emails, rejects bots, and shows a clear confirmation.
- [ ] Lighthouse mobile 95+ across Performance, Accessibility, Best Practices, SEO.
- [ ] Zero violations in an automated accessibility scan (axe), plus a manual keyboard-only pass.
- [ ] JSON-LD validates in Google's Rich Results Test.
- [ ] Site reads correctly at 360px, 768px, 1280px and 1920px widths.
- [ ] Legal name appears exactly as "Nugrowth Global LLC" in title, footer, schema and the PDF.
- [ ] The only domain and email shown are on nugrowthglobal.com.
- [ ] No home street address is published anywhere.

---

## 11. Still needed from Keith

1. The contact email on nugrowthglobal.com, a business phone number, and the contact name to show.
2. City to display.
3. The logo as a vector file (SVG or AI), or the source it was made from.
4. His final choice of primary NAICS code, matching what he enters in SAM.gov.
5. Verified PSC and NIGP codes for the supply lane.
6. UEI and CAGE once SAM.gov is active; eVA vendor ID; SWaM/Micro certificate when issued.
7. Two or three true details about his logistics experience.
8. Whether to show veteran status, and whether he will certify it.
9. Whether a card processor is set up, so the purchase-card line can go live.
10. Any real product photos. If none, v1 ships typographic.
