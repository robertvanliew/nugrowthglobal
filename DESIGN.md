---
name: Nugrowth Global
description: A procurement spec sheet, beautifully set. Paper, ink and hairlines in the company's navy, with gold held back for markers.
colors:
  navy: "#14233f"
  navy-deep: "#0c172b"
  gold: "#b8963e"
  gold-ink: "#7a5f1e"
  gold-on-navy: "#c9a54b"
  navy-line: "#2a3b5c"
  navy-muted: "#b3bdd0"
  ink: "#1a1f29"
  paper: "#f7f6f2"
  surface: "#ffffff"
  wash: "#efede6"
  line: "#dcd9d0"
  line-strong: "#c6c2b6"
  muted: "#5a6270"
  error: "#a3271c"
typography:
  display:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(2.5rem, 6vw, 4.75rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.028em"
    fontVariation: "'opsz' 72"
  headline:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(2rem, 3.6vw, 3rem)"
    fontWeight: 420
    lineHeight: 1.08
    letterSpacing: "-0.022em"
    fontVariation: "'opsz' 60"
  title:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(1.375rem, 2vw, 1.75rem)"
    fontWeight: 420
    lineHeight: 1.2
    letterSpacing: "-0.012em"
    fontVariation: "'opsz' 32"
  wordmark:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "1.1875rem"
    fontWeight: 500
    letterSpacing: "0.11em"
    fontVariation: "'opsz' 24"
  lede:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1.4vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0"
  mono:
    fontFamily: "Geist Mono, ui-monospace, Menlo, Consolas, monospace"
    fontSize: "1rem"
    fontWeight: 400
    letterSpacing: "0"
    fontFeature: "'zero' 1, 'tnum' 1"
rounded:
  control: "6px"
  tag: "3px"
  circle: "50%"
spacing:
  gutter: "clamp(1rem, 4vw, 2.5rem)"
  column-gap: "clamp(1rem, 2.5vw, 2rem)"
  section: "clamp(4rem, 9vw, 8.5rem)"
  row: "1rem"
  container: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.surface}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0 1.375rem"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.navy-deep}"
    textColor: "{colors.surface}"
  button-primary-on-navy:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
  input-text:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0.6875rem 0.875rem"
    height: "48px"
  copy-control:
    textColor: "{colors.muted}"
    rounded: "{rounded.control}"
    padding: "0 0.625rem"
    height: "36px"
  data-row-label:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    width: "9.5rem"
  data-row-label-on-navy:
    textColor: "{colors.gold-on-navy}"
    typography: "{typography.label}"
  data-row-value:
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
  nav-link:
    textColor: "{colors.ink}"
    padding: "0 0.75rem"
    height: "44px"
  nav-link-current:
    textColor: "{colors.navy}"
  wordmark:
    textColor: "{colors.navy}"
    typography: "{typography.wordmark}"
  step-marker:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy}"
    rounded: "{rounded.circle}"
    size: "1.625rem"
  primary-tag:
    textColor: "{colors.gold-ink}"
    rounded: "{rounded.tag}"
    padding: "0.125rem 0.4375rem"
---

# Design System: Nugrowth Global

## Overview

**Creative North Star: "The Spec Sheet, Beautifully Set"**

Every surface reads like a procurement data sheet that a typesetter cared about, printed in the company's navy and gold. The page is warm paper with cool near-black ink; structure comes from hairline rules, not containers. Facts are laid out as label/value rows: a small sentence-case label column on the left, the value on the right, and every identifier or code set in Geist Mono with slashed zeros and tabular figures. Newsreader carries the headlines in navy with optical sizing, so large type feels editorial rather than corporate.

Density is calm and generous: wide section padding, a 12-column grid, 56 to 64ch measures. One full-bleed navy band per page is allowed to hold the vendor identifiers, inverting the same row system onto navy with gold labels. Colour is held back: navy is the one voice for headings, actions and current state, and gold appears only as small markers, a few rules and the labels and focus ring on navy. The capability statement PDF is the same system set on a US Letter sheet.

Motion is quiet and once-only: a staggered load entrance on the hero (and on interior page headers), each section below the first fading up once as it enters view, a header that compacts on scroll, and 120 to 250ms ease-out state changes. Nothing loops or replays. Navy is the brand, so the world earns its difference by restraint: no red, no flags, eagles, handshakes, gradients or acronym walls.

**Key Characteristics:**
- Paper ground, ink text, hairline rules (1px) as the only structure.
- Label/value data rows with sentence-case labels, Geist Mono values and a copy control on identifiers.
- Navy for headings, actions, links and current state; gold only for markers, a few rules, and labels and focus on navy.
- Newsreader display with optical sizing, Geist for UI and body, Geist Mono for every code.
- One navy band per page, reusing the row system inverted.
- The wordmark is the only uppercase, tracked text in the system.
- Restrained, once-only motion on a single ease-out curve.

## Colors

A near-monochrome paper-and-ink palette with the brand navy as the single voice and brand gold held in reserve as a signal.

### Primary
- **Brand Navy** (navy): hero and section headings, primary buttons, text and arrow links, the current nav item and its underline, the wordmark, the full-bleed band, the opening rule of glance lists, steps and fact lists, the focus ring on paper, input caret and the scrollbar thumb.
- **Deep Navy** (navy-deep): hover and pressed state of every navy element; never used at rest.

### Secondary
- **Brand Gold** (gold): small markers and a few rules only. The wordmark square, the border of the numbered step circles, ordered-list markers in legal prose, the hairline border of the "Primary" NAICS tag, and the 3px rule under the capability statement header. It falls under 3:1 on paper, so it never carries text there.
- **Gold Ink** (gold-ink): gold dark enough for small text on paper; the "Primary" tag text.
- **Gold on Navy** (gold-on-navy): text and focus inside navy: Vendor Data Block labels, the focus ring on the band, the label column of the capability statement contact strip.

### Neutral
- **Ink** (ink): body text; the strong rule on tables, form section legends, the next-steps list and the footer top.
- **Paper** (paper): the page ground and the header; button fill on navy; the step circle fill.
- **Surface White** (surface): form fields and the menu button only. Content is never placed on white cards.
- **Wash** (wash): a step below paper for quiet fills: the file button hover, the scrollbar track.
- **Hairline** (line): the default 1px rule between rows, sections and columns.
- **Strong Hairline** (line-strong): field borders and the dashed file input.
- **Slate** (muted): labels, secondary copy, units, notes.
- **Navy Hairline** (navy-line) and **Navy Slate** (navy-muted): the rules and secondary text inside the navy band (7:1).
- **Signal Red** (error): field errors and the error summary only.

### Named Rules
**The One Voice Rule.** Navy is the only colour that means "heading", "act" or "you are here". Nothing else on paper is coloured except gold markers and the error red.

**The Gold Is a Signal Rule.** Gold is never a fill, a heading colour or a decoration. On paper it marks (square, circle border, list marker, tag border, a sheet rule) and stays under 12px in any dimension except a rule; as text it appears only as Gold Ink on paper or Gold on Navy on the band.

## Typography

**Display Font:** Newsreader (with metric-matched Georgia fallback)
**Body Font:** Geist (with metric-matched Arial fallback)
**Label/Mono Font:** Geist Mono (with ui-monospace, Menlo, Consolas)

**Character:** A bookish optical-size serif set tight against a precise, neutral grotesk, with a monospace that makes every code look like it came off the registration record.

### Hierarchy
- **Display** (400, clamp(2.5rem, 6vw, 4.75rem), 1.02, opsz 72): the home hero only, in navy, capped near 16ch. Interior page titles use a close sibling at clamp(2.375rem, 5vw, 4rem).
- **Headline** (420, clamp(2rem, 3.6vw, 3rem), 1.08, opsz 60): section headings, balanced wrap, navy on paper and paper on navy. Category titles step between this and Display at clamp(1.75rem, 3vw, 2.5rem).
- **Title** (420, clamp(1.375rem, 2vw, 1.75rem), 1.2, opsz 32): step, fieldset and list-item titles. Larger list titles (why-list, other categories) step up to 1.375 to 2rem in the same face.
- **Wordmark** (500, 1.1875rem, 0.11em tracking, uppercase, opsz 24): "NUGROWTH GLOBAL" in navy, the one uppercase exception. Tracking tightens to 0.07em and 0.05em on narrow phones.
- **Lede** (400, clamp(1.0625rem, 1.4vw, 1.25rem), 1.55): the paragraph under a page or hero title, 56ch max.
- **Body** (400, 1rem rising to 1.0625rem at 64rem, 1.6): running copy, 64ch measure, pretty wrap.
- **Label** (500, 0.8125rem / 13px, no tracking, sentence case): the label column of data rows, table heads, footer column heads, the sheet-header line. Slate on paper, Gold on Navy on the band.
- **Mono** (400, 0.8125 to 1.0625rem, slashed zero, tabular figures): NAICS codes, identifiers, years, phone numbers. Codes are joined with a spaced middle dot.

### Named Rules
**The Every Code Is Mono Rule.** Any identifier, classification code, year or number a buyer might copy into a form is set in Geist Mono. Prose never carries codes in the sans.

**The Label Is a Column Rule.** Labels name a value beside or below them (a row, a table column, a footer list). They never float above a headline as decoration.

**The One Uppercase Rule.** Labels are sentence case at 13px, weight 500, with no tracking. The wordmark is the only uppercase, tracked text; nothing else is set in tracked capitals.

## Layout

A 1200px container with fluid gutters (clamp(1rem, 4vw, 2.5rem)) on a 12-column grid. Asymmetric splits are the habit: 8 columns of copy against a 4-column glance list starting at column 9; 5 columns of copy against a 6-column data block in the navy band; an 8-column form against a 3-column sticky aside. Sections are separated by generous fluid padding (clamp(4rem, 9vw, 8.5rem)) and a single hairline between adjacent sections. Two-lane comparisons and the home category grid split 1:1 with a vertical hairline, drawn with rules rather than boxes.

The home page opens with a running sheet header: a navy top rule and a hairline bottom rule bracketing one 13px line, the descriptor on the left and the legal name and formation year on the right.

Breakpoints: the header collapses to a menu and every split stacks below 64rem; lanes, steps, the category grid and tables go single-column below 48rem; data rows drop the label column to a stacked label above the value below 34rem. Tables become stacked rows on small screens rather than scrolling. Every interactive target is at least 44px tall (copy chips use an invisible hit-area extension).

The capability statement is a fixed US Letter sheet (8.5 by 11in, zero page margin): a navy header with a 3px gold bottom rule, a two-column body (main column against a 2.75in company data column) and a navy contact strip at the foot.

## Elevation & Depth

Flat. Depth comes from rules and one tonal inversion (the navy band), never from shadow. The header is solid paper and gains a hairline bottom border once the page scrolls.

### Shadow Vocabulary
- **Button lift** (`box-shadow: 0 1px 0 rgba(255,255,255,0.12) inset, 0 1px 2px rgba(15,22,19,0.18)`): primary button on paper only; removed on navy.

### Named Rules
**The Rule, Not the Box Rule.** Content is grouped by 1px hairlines above and below, never by a filled or shadowed card. A strong rule opens a list or table (navy on glance, step and fact lists; ink on tables, form sections and the footer); light hairlines separate its rows.

## Shapes

Square-cornered at the page level, softly rounded at the control level. Buttons, fields, copy chips and the menu button share one 6px radius; the "Primary" code tag uses 3px; the wordmark square 1px. Hairline rules run full width with no end caps. The only circles are the numbered step markers that sit on the steps' navy rule. Icons are thin-stroke line icons from one set, used rarely.

## Components

### Buttons
Single primary style sitewide: solid, confident, quiet.
- **Shape:** gently rounded (6px), 48px tall (52px large variant in the hero and form submit; 42px compact in the header), 0 1.375rem padding, weight 540.
- **Primary:** Brand Navy fill, white text, trailing arrow icon, subtle lift shadow.
- **Hover / Focus:** fill deepens to Deep Navy and the arrow nudges 2px right (fine pointers only); navy focus ring at 3px offset; press scales to 0.97.
- **On navy:** inverts to Paper fill with Ink text and no shadow; hover goes white; focus ring is Gold on Navy.
- **Arrow link:** the secondary action. Navy text with an arrow; a 1px underline draws in from the left on hover while the arrow moves 3px. On the band it is Paper.

### Data Rows (Vendor Data Block)
The signature component. A definition list with a top rule, each row a 9.5rem label column plus a value column, minimum 3.5rem tall, separated by hairlines. Labels in the sentence-case Label style; values in Geist Mono at 1.0625rem with an optional Slate note (the NAICS title). Has a paper variant, a navy variant (Navy Hairline rules, Gold on Navy labels, paper values, Navy Slate notes) and a compact footer variant (8rem labels, 0.875rem values, no copy control).

### Copy Control
A 36px outlined chip (6px radius, hairline border, label-coloured text) at the end of an identifier row or code table row. On click the copy icon blurs and scales out while a check scales in over 200ms, the chip takes the value colour (navy on paper), the text reads "Copied" for 1.8s, and a live region announces the copied value.

### Code Table
Tables use an Ink rule under sentence-case Label column heads, hairlines between rows, a 520-weight first column and tabular figures. Codes are mono at 1.0625rem; the primary code carries a small "Primary" tag (Gold border, Gold Ink text, 3px radius). Each row ends in a copy control.

### Inputs / Fields
- **Style:** white surface, Strong Hairline 1px border, 6px radius, 48px minimum height, navy caret. Codes and part numbers use a mono input.
- **Focus:** 2px navy outline at 1px offset and the border turns Ink. Hover darkens the border to Slate.
- **Error:** Signal Red border and a red message under the field; an error summary panel with a red border collects them.
- **File input:** dashed Strong Hairline field with a paper button outlined in Ink.

### Navigation
Geist 0.9375rem in Ink, 44px targets. Hover draws a 1px underline from the left; the current page is navy with a permanent navy underline. The header shrinks from 4.5rem to 3.75rem on scroll. Below 64rem the links become a full-height paper sheet of Newsreader 1.625rem rows separated by hairlines, with a full-width primary button at the end; the menu icon crossfades with a 45 degree rotation.

### Wordmark and Logo Slot
The logo slot reads `company.logo.onPaper` (header) and `company.logo.onNavy` (capability statement header and other navy surfaces). Until the supplied SVG arrives it renders the typographic wordmark: a 0.625rem gold square followed by "NUGROWTH GLOBAL" in the Wordmark style, navy on paper and paper on navy.

### Steps
A three-column ordered list. Each step hangs from a 1px navy rule, with its mono number in a 1.625rem paper circle with a gold border, sitting on the rule.

### Capability Statement Sheet
The print layout of the same system. Section heads are Newsreader 13pt, weight 500, navy, over a 1px navy rule; data labels are 8pt Slate, values mono; rows are separated by hairlines. Header and contact strip are navy with Gold on Navy labels. Built from the same company config as the site so the two cannot disagree.

### Motion
One curve (cubic-bezier(0.23, 1, 0.32, 1)). The hero and interior page headers enter once on load: children rise 10px and fade in over 760ms, staggered 70ms. Every section after the first fades up once as it enters view: its content wrapper goes from opacity 0 and a 16px offset to rest over 700ms (opacity) and 800ms (transform), then is never observed again. Anchor jumps reveal their target at once. The fade-up only runs when the page has the `.js` class, which an early inline flag sets. If the site script has not loaded within 3s, the flag is removed so no section stays hidden. Automated browsers are skipped so captures see final content. The header compacts over 220ms. State changes run 120 to 250ms. Under reduced motion the entrance and the fade-up are off and all content shows at rest.

## Do's and Don'ts

### Do:
- **Do** separate content with 1px hairlines (line) and open each list or table with a 1px navy or Ink rule.
- **Do** set every identifier, code and year in Geist Mono with slashed zeros, and give buyer-facing identifiers a copy control.
- **Do** keep Brand Navy for headings, actions, links and current state, and use Deep Navy for their hover.
- **Do** use a navy focus ring on paper and a Gold on Navy focus ring inside the navy band (2px, 3px offset; 1px offset on fields).
- **Do** keep gold to small markers and rules, Gold Ink for small text on paper, and Gold on Navy for labels on the band.
- **Do** set labels in sentence case at 13px, weight 500, with no tracking, in Slate (Gold on Navy on the band).
- **Do** keep content visible without the script: the section fade-up runs only when `.js` is set, with the 3s failsafe.
- **Do** keep motion once-only and on the shared ease-out curve (cubic-bezier(0.23, 1, 0.32, 1)), 120 to 250ms for state changes, and collapse it under reduced motion.

### Don't:
- **Don't** pair navy with red, or use flags, eagles, shields, handshakes, gradients or acronym walls.
- **Don't** put content in shadowed or filled cards; white surface is reserved for form controls.
- **Don't** introduce a second accent colour, set gold as body text on paper, or use gold as a fill, heading or decorative colour.
- **Don't** set any text other than the wordmark in tracked uppercase.
- **Don't** place a label above a headline as a kicker; labels name values.
- **Don't** set codes in the sans or in prose without the mono face.
- **Don't** loop or repeat an animation, animate on every scroll pass, or add a reveal beyond the one section fade-up and the hero entrance.
