---
name: Tiziano Cappai
description: A personal site that is a plain page of text and links, on purpose.
colors:
  paper: "#fff"
  ink: "#1a1a1a"
  hyperlink-blue: "#0645ad"
  visited-violet: "#5a2d91"
  night-paper: "#121212"
  night-ink: "#e6e6e6"
  night-hyperlink-blue: "#8ab4f8"
  night-visited-violet: "#c58af9"
typography:
  headline:
    fontFamily: "ui-serif, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.3
  title:
    fontFamily: "ui-serif, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
  subtitle:
    fontFamily: "ui-serif, Georgia, serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "ui-serif, Georgia, serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "ui-serif, Georgia, serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
spacing:
  page-block: "1.5rem"
  page-inline: "1rem"
  footer-gap: "3rem"
components:
  link:
    textColor: "{colors.hyperlink-blue}"
  link-visited:
    textColor: "{colors.visited-violet}"
  page:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: "1.5rem 1rem"
    width: "65ch"
  footer:
    typography: "{typography.label}"
---

# Design System: Tiziano Cappai

## Overview

**Creative North Star: "The Plain Page"**

The site is a plain HTML page, chosen on purpose. The browser does its job, and the stylesheet only makes reading comfortable: a serif from the operating system, a text column of readable width, link colours with strong contrast, and dark mode that follows the system. Nothing else is added. The lack of styling is the design: it shows that the site is light and fast, and puts the content in front.

Pages are a single column of text in reading order: heading, paragraphs, lists of links. Hierarchy comes from a short heading scale and from document structure, not from colour, boxes or spacing systems. The reference is berkshirehathaway.com: text first, links instead of decoration. It is an inspiration, never a copy.

The whole stylesheet is a few lines, inlined in every page. Every proposed visual addition must justify itself against that number.

**Key Characteristics:**
- One column of text, 65 characters wide, centred.
- The serif of the operating system; no web fonts.
- Blue underlined links, violet when visited: the conventions of the web, not a brand palette.
- Light and dark themes follow `prefers-color-scheme`; there is no toggle.
- No motion, shadows, borders, rounded corners or containers.

## Colors

Two neutrals and the two standard link colours, defined again for dark mode. All text and link pairs reach at least 7:1.

### Primary
- **Hyperlink Blue** (light / dark tokens in frontmatter): every link, underlined. It is the only colour that marks something you can act on.

### Secondary
- **Visited Violet** (light / dark tokens in frontmatter): links already followed. It gives the reader a memory of the path, as browsers always did.

### Neutral
- **Paper / Night Paper**: the page background, flat and full-bleed.
- **Ink / Night Ink**: all text, headings included. Not pure black or white, to soften glare.

### Named Rules
**The Link-Only Colour Rule.** Colour other than ink means "this is a link". Do not use the blues or violets for headings, emphasis or decoration.

**The 7:1 Rule.** Any new colour pair for text must reach 7:1 contrast in both themes, as the current ones do.

## Typography

**Body Font:** ui-serif (with Georgia, then the generic serif)

**Character:** The reading serif of the visitor's own system (New York on Apple devices, Georgia elsewhere). It reads like a letter or a printed page, and it costs zero bytes.

### Hierarchy
- **Headline** (bold, 1.5rem, line-height 1.3): the single `h1` of each page, the page title.
- **Title** (bold, 1.25rem, line-height 1.3): `h2`, the sections of a page (Summary, Experience, Personal projects).
- **Subtitle** (bold, 1.125rem, line-height 1.3): `h3`, one item inside a section (a job, a project). Same size as body: weight alone tells it apart.
- **Body** (regular, 1.125rem, line-height 1.6): paragraphs and lists, inside a column of at most 65ch.
- **Label** (regular, 1rem): the footer ("Last updated", language switch).

The heading scale steps by a ratio of about 1.2 (1.5 → 1.25 → 1.125rem). Headings have more space above than below (`h2` 2.5rem / 0.5rem, `h3` 1.75rem / 0.25rem), so each binds to the content it opens: a paragraph or list right after an `h2` or `h3` drops its own top margin and sits directly under it (the company and dates under a job, the summary under its section). An `h3` right after an `h2` keeps its 1.75rem, the interval between items. Headings use `text-wrap: balance`, paragraphs and list items `text-wrap: pretty`.

### Named Rules
**The One Family Rule.** One family, from the system, for everything. Hierarchy comes from size and weight only.

**The Descending Heading Rule.** Every heading level is smaller than the one above it, or the same size and lighter; never larger. A new heading style must fit between the existing steps.

## Layout

A single centred column: `max-width: 65ch`, margin auto, padding 1.5rem top and bottom and 1rem at the sides. The same layout works on phones and on desktop, so there are no breakpoints.

Rhythm comes from proximity, never from containers. Three intervals, from tight to wide:
- **Inside an item** (a job, a project): the line right after its `h3` sits directly under it; following paragraphs and lists sit 0.5rem below the block before. List items are 0.25rem apart.
- **Between items:** the `h3` top margin (1.75rem).
- **Between sections:** the `h2` top margin (2.5rem); the footer sits 3rem below the content, its lines 0.25rem apart.

Lists indent by 1.25em, enough for the bullet without wasting width on phones.

There is no persistent header or menu. The homepage is a list of links to every page and contact; every other page opens with the name as a link home, and the footer carries the language switch.

### Named Rules
**The Proximity Rule.** Things that belong together sit closer than things that do not. Group with spacing first; if spacing is not enough, the structure is wrong, and a box will not fix it.

## Elevation & Depth

Flat. There are no shadows, no layers and no tonal surfaces: one background colour per theme, with text on it. Depth is not part of this system.

### Named Rules
**The No-Box Rule.** Content is never placed in a card, box or panel. No border, background fill, shadow or rounded corner groups content: headings, paragraphs and lists do it.

## Components

There is no component library. The "components" are styled HTML elements.

### Links
- **Default:** Hyperlink Blue, underlined (the underline is always on, not only on hover).
- **Visited:** Visited Violet.
- **Focus:** 2px solid outline in the current colour, with a 2px offset (`:focus-visible`).
- **Hover:** no change; the browser default.

### Link lists
Plain `ul` with browser bullets: the homepage link list, Career achievements and skills, client work on Projects. Inline separators are a middle dot (`·`) between related links or facts.

### Footer
Label size, 3rem below the content: "Last updated" with the localized month, then the link to the same page in the other language.

## Do's and Don'ts

### Do:
- **Do** use semantic HTML (`h1`–`h3`, `p`, `ul`, `section`, `article`) and let the browser style it.
- **Do** keep the text column at 65ch and the body at 1.125rem / 1.6.
- **Do** keep links underlined, in Hyperlink Blue, and visited links in Visited Violet.
- **Do** define every new colour for both themes and check it reaches 7:1.
- **Do** keep the visible focus outline (2px solid currentColor, 2px offset).

### Don't:
- **Don't** put content in cards or boxes: no borders, backgrounds, shadows or rounded corners around groups of content.
- **Don't** load web fonts or add a second font family.
- **Don't** add animations or transitions (the test suite fails on them).
- **Don't** use the link colours for anything that is not a link.
- **Don't** add an external stylesheet; the CSS stays inlined in the page.
