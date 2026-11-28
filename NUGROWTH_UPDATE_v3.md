# Nugrowth Global LLC: Update v3 (November 27, 2026)

Supersedes the business-model parts of `NUGROWTH_BUILD_BRIEF.md` (v2). Design, voice, honesty rule, tech and SEO sections of v2 still apply.

## What changed (from Keith)

- **Business model:** service contractor, not a supplies reseller. Three service lines:
  1. Scheduled courier and medical supply logistics: NAICS 492110, PSC R602, NIGP 962-24
  2. Local messenger and same-day delivery: NAICS 492210, PSC R602, NIGP 962-24
  3. Commercial and government custodial services: NAICS 561720, PSC S201, NIGP 910-39
- Primary NAICS 492110. Navigation "Supplies" became "Services". All supply pages removed and redirected to `/services`.
- Facts: formed 2026-11-24, VA SCC ID 12109620, contact Keith Lin Sutton Jr. (Owner), procurement@nugrowthglobal.com, (804) 986-8246, Glen Allen, VA. eVA registered vendor. Accepts government purchase cards and ACH.
- Capability statement PDF is live and linked from Home, Government Buyers, Services and the footer.

## Decisions made on Keith's data (confirmed with Robert)

| Item in Keith's data | Decision | Why |
|---|---|---|
| Street address (apartment) | City and state only: Glen Allen, VA | Home address; brief forbids publishing it |
| EIN | Not published; "EIN and W-9 provided on request" | Public EINs enable business identity theft; buyers get it from the W-9 |
| Medical specimen transport, chain of custody | Softened to pharmacy, clinic supply and administrative transport | Needs DOT/UN3373, OSHA bloodborne-pathogens training and HIPAA procedures; add back once Keith confirms |
| UEI, CAGE, SWaM, Henrico license ("pending") | Not shown until issued | Honesty rule: show only what is true today |
| "Minority-owned" | Shown as an ownership fact, not as "certified" | SWaM certification is in progress |
| "Prime Government Service Contractor" | "Government service contractor" | "Prime" implies awarded prime contracts |
| 485991, NIGP 952-94, PSC V119 (special needs transportation) | Not listed | Keith did not include them in the site request; reserve capability |
| DUNS | Dropped | No longer used by SAM.gov |

## Still needed from Keith

1. UEI and CAGE when SAM.gov validation completes (then `identifiers.uei/cage` with `show: true`, `registrations.samActive: true`)
2. SWaM certificate (then `registrations.swamCertified` and `microCertified`)
3. eVA vendor ID
4. Two or three true details about his logistics background (About page and capability statement)
5. Confirmation of specimen-handling training and procedures, if he wants the medical wording expanded
6. SAM.gov, SBA and eVA profile URLs once public
