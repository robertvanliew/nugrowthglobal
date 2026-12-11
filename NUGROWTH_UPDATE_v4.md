# Nugrowth Global LLC: Update v4 (December 11, 2026)

Implements Keith's "Website Copy & Procurement Revision Guide". Supersedes the business-model parts of `NUGROWTH_UPDATE_v3.md`.

## What changed

- **Four capability pillars** (`/services`):
  1. Courier, messenger and scheduled logistics: NAICS 492110, 492210 · NIGP 962-24 · UNSPSC 78102200 · PSC R602
  2. Custodial and janitorial facilities support: NAICS 561720 · NIGP 910-39, 910-03, 910-09, 910-27 · UNSPSC 76110000 · PSC S201
  3. Military, tactical and industrial equipment supply: NAICS 423990 · UNSPSC 46180000
  4. Cybersecurity and technical monitoring support: NAICS 541519, 541512 · NIGP 920-37, 918-30, 208-88 · UNSPSC 43233200, 81111800
- `/services/messenger-delivery` merged into courier and redirected.
- Hero, "Why procurement officers choose Nugrowth Global", footer tagline, RFQ intake prompt (24 business hours) and email signature wording from the guide.
- Vendor data block on Home, Services, every capability page, Government Buyers and the PDF: VA SCC ID, eVA supplier ID, SAM.gov UEI/CAGE "Registration in progress", Virginia SWaM "Application in progress", P-Card, ACH and PO (Net 30).
- "Healthcare systems" and all clinical wording removed everywhere.
- Capability statement PDF regenerated from the same config: four pillars with codes, differentiators, founder experience (U.S. Navy supply and watchstanding discipline), contact with Glen Allen, VA 23060.

## Decisions made on the guide (confirmed with Robert)

| Item in the guide | Decision | Why |
|---|---|---|
| EIN on the site, footer, PDF and signature | Kept "EIN and W-9 provided on request". The number is not stored anywhere in this repository | Public EINs are a common target for fraudulent filings and fake vendor accounts; this repository is public |
| NAICS 332999 and 339920 (equipment) | Left out; 423990 shown | Both are manufacturing codes; a reseller claiming them can trip the nonmanufacturer rule on set-asides |
| Equipment NIGP 962-24 and 332-99 | Left out until confirmed | 962-24 is the courier code; 332-99 could not be verified in eVA's list |
| Military and tactical gear | Page states non-restricted items only, no ITAR- or EAR-controlled articles | Matches Keith's own "non-restricted" wording and protects him |
| Cybersecurity | Page states scope excludes clearance, CMMC and FedRAMP work | The guide's own instruction |
| NIGP 910-03, 910-09, 910-27, 920-37, 918-30, 208-88 | Listed by code; titles shown as "Title as listed in eVA" | Official titles not confirmed |

## Still needed from Keith

1. UEI and CAGE when SAM.gov registration completes (fill `identifiers.uei/cage`, set `show: true`)
2. SWaM certificate (set `registrations.swamCertified`; clear `inProgress.swam`)
3. Official NIGP titles for 910-03, 910-09, 910-27, 920-37, 918-30, 208-88, and any NIGP codes for equipment supply
4. If he manufactures anything, confirmation before 332999 or 339920 are added
