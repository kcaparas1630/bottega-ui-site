---
name: "bottega-ui-site"
description: The site layer over the bottega-ui house language. An ink stage around a workshop bench, where the visitor commissions a look and follows the job on a flat yellow order form, with billboard type and strict pieces that stay exactly as the package draws them.
colors:
  sign-ink: "#171715"
  line-yellow: "#f2b90c"
  yellow-deep: "#d49f00"
  stone-ground: "#ecece6"
  panel-white: "#ffffff"
  timetable-grey: "#55554e"
  ahead-grey: "#85857d"
  disabled-fill: "#d9d9d2"
  on-ink-secondary: "rgba(255, 255, 255, 0.7)"
  on-ink-link: "rgba(255, 255, 255, 0.75)"
  on-ink-outline: "rgba(255, 255, 255, 0.4)"
  on-ink-off: "rgba(255, 255, 255, 0.6)"
  on-ink-rule: "rgba(255, 255, 255, 0.15)"
  on-yellow-body: "rgba(23, 23, 21, 0.8)"
typography:
  display-billboard:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(3.5rem, 7.4vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: "-0.04em"
  display-close:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(3rem, 6.5vw, 5.5rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 5vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  subline:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 2.2vw, 1.875rem)"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.625
  body:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
    lineHeight: 1.625
  label:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 700
  command:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "15px"
    fontWeight: 400
  stencil-poster:
    fontFamily: "Saira Stencil, Schibsted Grotesk, sans-serif"
    fontSize: "min(27vw, 46svh)"
    fontWeight: 800
    lineHeight: 0.8
    letterSpacing: "-0.04em"
  stencil-number:
    fontFamily: "Saira Stencil, Schibsted Grotesk, sans-serif"
    fontSize: "clamp(6rem, 15vw, 13rem)"
    fontWeight: 800
    lineHeight: 0.78
    letterSpacing: "-0.04em"
  stencil-label:
    fontFamily: "Saira Stencil, Schibsted Grotesk, sans-serif"
    fontSize: "clamp(1.5rem, 2.4vw, 2rem)"
    fontWeight: 800
    lineHeight: 1
  ticket-field:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "15px"
    fontWeight: 700
rounded:
  tag: "3px"
  control: "4px"
  panel: "6px"
  window: "10px"
spacing:
  stage-gutter-mobile: "24px"
  stage-gutter: "56px"
  reading-gutter-mobile: "36px"
  reading-gutter: "88px"
  nav-height: "72px"
  control-height: "48px"
components:
  get-started:
    backgroundColor: "{colors.line-yellow}"
    textColor: "{colors.sign-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 22px"
    height: "48px"
  get-started-hover:
    backgroundColor: "{colors.yellow-deep}"
  get-started-active:
    backgroundColor: "{colors.sign-ink}"
    textColor: "{colors.panel-white}"
  copy-command-stone:
    backgroundColor: "{colors.panel-white}"
    textColor: "{colors.sign-ink}"
    typography: "{typography.command}"
    rounded: "{rounded.control}"
    padding: "0 6px 0 16px"
    height: "48px"
  copy-command-ink:
    backgroundColor: "{colors.sign-ink}"
    textColor: "{colors.panel-white}"
    typography: "{typography.command}"
    rounded: "{rounded.control}"
    padding: "0 6px 0 16px"
    height: "48px"
  top-bar:
    backgroundColor: "{colors.sign-ink}"
    textColor: "{colors.on-ink-link}"
    typography: "{typography.label}"
    height: "72px"
  top-bar-github:
    backgroundColor: "{colors.sign-ink}"
    textColor: "{colors.panel-white}"
    rounded: "{rounded.tag}"
    padding: "0 12px"
    height: "36px"
  product-window:
    backgroundColor: "{colors.panel-white}"
    textColor: "{colors.sign-ink}"
    rounded: "{rounded.window}"
  docket:
    backgroundColor: "{colors.line-yellow}"
    textColor: "{colors.sign-ink}"
    typography: "{typography.ticket-field}"
    rounded: "0"
    padding: "12px 14px"
  job-line:
    backgroundColor: "{colors.line-yellow}"
    textColor: "{colors.sign-ink}"
    typography: "{typography.ticket-field}"
    rounded: "0"
    padding: "8px 14px"
---

# Design System: bottega-ui-site

## Overview

**Creative North Star: "The Workshop"**

The site is the package's first host app, and it wears the package's house language unchanged: Schibsted Grotesk, the stone and ink palette, one yellow, 2px ink borders, flat surfaces and the depart, travel, arrive motion grammar. Every component on it is a live `bottega-ui` component drawn exactly as [the package's DESIGN.md](https://github.com/kcaparas1630/bottega-ui/blob/main/DESIGN.md) designs it. This file does not repeat those rules. It records only what the site adds around the pieces.

_Bottega_ is a workshop, and the home page is one (ADR 0002). The visitor is a client. On the bench sits a piece built from the package, and above it, attached by a perforation, the job ticket: a flat yellow order form where the visitor ticks one of four clients. Each tick re-skins the whole bench, ground, type, corners and every component, through theme tokens alone. The job then travels down the page through four stations, each stamping it, and ends at the collection desk on the ink close.

The workshop is drawn with flat colour, rules and type only. It refuses the warm-brown craft costume: no wood, no kraft paper, no textures, no hand-drawn marks, no tilted tags. Its one grammar is the order form: small labels over values on ruled lines, ticked boxes, perforations, job numbers and ink stamps, repeated on every section.

**Key Characteristics:**

- An ink top bar, then the bench in the commission's own ground, then the stations on Stone Ground, then the ink collection desk running into the ink footer.
- The job ticket is Line Yellow paper with Sign Ink rules and type. It is workshop property: it never follows the visitor's look.
- The job number is set at poster scale in the stencil face, running off the bench's bottom edge.
- Stamps are Sign Ink, never a new hue.
- Billboard display type: weight 800, line-height 0.86 to 0.92, letter-spacing -0.04em.

## Colors

The package palette, used in larger fields.

### Primary

- **Line Yellow**: the job ticket and the job line (the workshop's paper), and the Get started action. Hover deepens to **Yellow Deep**.

### Neutral

- **Sign Ink**: the top bar, the collection desk and the footer; the ticket's rules, type and ticked boxes; every stamp; all text on light grounds.
- **Stone Ground**: the stations and the house commission's bench.
- **Panel White**: the piece's frame in the house commission, and primary text on ink.
- **Timetable Grey**: lead and body copy on stone.
- **On-ink tones**: secondary copy on ink is white at 70%, links at 75%, outlines at 40%, the footer rule at 15%.

### The commissions' colours

The four commissions' grounds, inks and primaries (a dark radio app, a cream table booking, a lilac habit tracker) are content: each is a visitor's look, made with `themeVariables`, and stays inside the bench. They are never used outside it.

### Named Rules

**The Bookend Rule.** Sign Ink opens the page (the top bar) and closes it (the collection desk into the footer, with no stone gap between them). Between them the bench takes the commission's ground and the stations sit on Stone Ground.

**The Paper Rule.** Line Yellow is the workshop's paper: the job ticket and the job line. No section takes a yellow ground, and nothing yellow sits on the paper.

**The Stage Inversion Rule.** On Sign Ink, yellow needs no ink edge: the ink is its edge. Outlines on ink are white at 40%, and the focus ring inverts to an ink gap with a white ring.

**The No New Colour Rule.** The site adds no hue. Stamps are Sign Ink. Secondary tones on ink come from white at reduced opacity.

## Typography

**Display Font:** Schibsted Grotesk (with system-ui, sans-serif), served by `bottega-ui/styles.css`
**Body Font:** Schibsted Grotesk
**Workshop Font:** Saira Stencil, the one face the site adds, self-hosted through `next/font`: job numbers, station names, the ticket's title and the stamps. It is the lettering painted on a workshop's crates.
**Mono:** the system monospace stack: install commands, and the ticket's fields, which are data.

The four commissions also load the faces their looks name (JetBrains Mono, Fraunces, Nunito). They are content, scoped to the bench, and are not preloaded: about 150 KB that the home page fetches once the bench uses them. The stencil is about 35 KB and is preloaded, since the first screen sets the ticket and the job number in it.

### Hierarchy

- **Display Billboard** (800, clamp(2.75rem, 5.2vw, 4.75rem), 0.92): the hero claim, once per page.
- **Display Close** (800, clamp(3.5rem, 12vw, 11rem), 0.84): "Collect your order." on ink.
- **Headline** (800, clamp(2.75rem, 7vw, 6rem), 0.9): section headlines.
- **Stencil Poster** (Saira Stencil 800, min(27vw, 46svh), 0.8): the job number on the bench, from lg.
- **Stencil Number** (Saira Stencil 800, clamp(6rem, 15vw, 13rem), 0.78): a station's number.
- **Stencil Label** (Saira Stencil 800, clamp(1.5rem, 2.4vw, 2rem)): a station's name, the route, the ticket's title.
- **Lead** (500, 1.25rem, 1.625), **Body** (500, 1.125rem or 1rem, 1.625), **Label** (700, 15px).
- **Ticket Field** (mono 700, 15px; its label at 14px): the ticket's fields and the job line.
- **Display Numeral** (800, clamp(3rem, 6vw, 5rem), 0.9, tabular figures): the receipts at Inspection.

### Named Rules

**The Billboard Rule.** Display headlines are weight 800, line-height 0.92 or tighter, letter-spacing -0.04em, and wrap with `text-wrap: balance`.

**The Package Floor Rule.** The package's Glance and Sentence Case rules hold: nothing under 14px, no tracked capitals, no kickers above headlines. Stencil words are set in sentence case like everything else. A station's name is its heading, not a label above one.

## Layout

The hero is the bench: a two-column grid from lg, the claim, description and actions on the left (5 parts), the job ticket over the piece on the right (7 parts). Below lg it stacks claim, actions, ticket, piece, and the ticket's client choices sit in the first phone screen. The piece's frame is sized to the tallest commission so the bench never jumps; the shorter pieces are centred in it.

The stations follow on Stone Ground: the headline and the bottega definition, the job line and the route, then four stations divided by perforations, each with its number and stamp in a narrow column and its evidence beside its words. The collection desk on ink closes the page.

Two gutters. The **stage gutter** (24px, 56px from md) aligns the top bar, the bench, the stations and the desk. The **reading gutter** (36px, 88px from md) belongs to the reading pages.

## Elevation & Depth

Flat, as the package requires. Depth comes from tonal grounds, 2px ink borders, and the perforation that joins the ticket to the piece. The one shadow is on the phone's floating menu button. No blurs or gradients outside the quotations listed under Don't.

### Shadow Vocabulary

- **Focus ring on light** (`0 0 0 3px #ffffff, 0 0 0 6px #171715`): the package's ring, applied to plain links.
- **Focus ring on the ticket**: a 3px Sign Ink outline inset 5px, inside the tick box's row.
- **Focus ring on ink** (`0 0 0 4px #171715, 0 0 0 8px #ffffff`).
- **Floating menu button** (`0 6px 18px rgb(23 23 21 / 0.3)`): the one true shadow.

## Shapes

The package's tight radii: tag 3px, control 4px, panel 6px, and 10px for the product window on Compositions. The job ticket and the job line are square: paper is cut, not rounded. The piece's frame takes the commission's own panel radius below the perforation and is square where the ticket joins it, with a half-round notch on each side of the join. Stamps are round and set at -12deg, the only angle on the site.

## Components

The components themselves are `bottega-ui` and follow the package's DESIGN.md. The site's own pieces:

### Get started (the forward action)

- **Shape:** control radius (4px), 48px tall, 22px side padding, 2px ink border.
- **Default:** Line Yellow ground, ink label at 700, a stroked arrow that departs 3px on hover.
- **Hover / Active:** Yellow Deep; pressed turns ink with a white label and drops 1px. Transitions use the package's quick timing and settle curve; none under reduced motion.

### Copy command

- **Style:** a 48px row holding the command in monospace and a Copy button at the tag radius. Two tones: on stone, a white field with a 2px ink border; on ink, a transparent field with a 40% white border.
- **State:** the button reads "Copied" for 2 seconds and announces it through a status region.

### Teach your agent

A 48px button at the control radius with a 2px Sign Ink border on Panel White, used on light grounds only. It copies the agent lesson and reads "Copied for your agent" for 2 seconds, announced through a status region. Where the clipboard is blocked, a line under it links to the lesson.

### The job ticket (signature)

Line Yellow paper, a 2px Sign Ink border, square corners. A title row in Stencil Label: "Job ticket", the job number, and a Pause or Play control divided off by a 2px rule. Below it, "Client" with four tick boxes (20px, 2px ink border; ticked fills ink with a yellow check that lands with the package's arrive overshoot), then the fields: piece, type, corners, paint (the look's four colours as one swatch strip), and inspected (the package's browser test count). Each field is a 14px label over its value on a 1.5px ink rule. The Pass stamp sits in the ticket's lower right corner, on the paper, so it reads over every commission. Below sm the ticket keeps the clients, type and paint and drops the piece, corners and inspected fields.

### The job line

A single row of Line Yellow paper with a 2px ink border: the job number in the stencil face, the client, the paint strip and where the job is ("on the floor", "ready for collection"). It follows the commission ticked in the hero.

### The stamp

An ink circle with an inner ring, a word set across its centre in the stencil face (Pass, Issued, Serviced, Taught) and a short line beneath. No stamp is drawn under 5.5rem wide, so the line, at 23 of the stamp's 140 units, never falls under 14px. Set at -12deg with `mix-blend-mode: multiply`. A station's stamp lands once, when the station is two thirds up the screen: it falls from 2.2× scale in 420ms on the arrive overshoot. Under reduced motion it is simply there.

### The perforation

A row of 5px Sign Ink dots on a 16px pitch. It divides the stations and joins the ticket to the piece (there as a dashed 2px border with its two notches).

### The product window

On Compositions: a white frame with a 2px ink border and 10px corners, a 40px chrome row with three Disabled Fill dots and a caption, then the content at 40px padding.

### Step rule

Numbered steps sit under a 2px ink rule across the top, title at 800, body in Timetable Grey, optional copy command beneath.

### Navigation

- **Top bar:** 72px Sign Ink bar; wordmark left at 800, destinations centred at 15px bold in white at 75% rising to full white on hover, GitHub right as a 2px outlined tag.
- **Below lg:** the menu is a sheet. On a phone a round ink button floats at the bottom right, steps aside while the page scrolls down, and opens a sheet that rises from the bottom and closes when dragged down. On a tablet a panel icon in the top bar opens a sheet that slides in from the left. The sheet searches every page and groups them by site, docs, components and links that leave the site.
- **Docs, from lg:** a sticky sidebar lists Getting started and every family; the current page takes the panel-white fill. Family pages carry an outline of their sections that marks the section being read: a rail beside them from 2xl (1536px), and a fold-out under the title below it. Each docs page ends with previous and next tiles.

### Footer

Continues the ink close with no break: a 15% white rule, the wordmark at display scale, one line of tagline in white at 70%, and links at 75% that underline on hover.

## Motion

One authored moment: the change of commission. A tick opens the new look as a circle from the tick box over 900ms (a view transition clipped by `circle()`, eased `cubic-bezier(0.65, 0, 0.2, 1)`). Where the browser has no view transitions the look changes at once. On first load the bench plays through the four commissions once, 2.6s on the first and 5.2s on each after, and stops on any pointer, key or focus, on hover, or when scrolled away. Pause and Play sit on the ticket. Under reduced motion nothing plays and nothing wipes.

The rest is quiet: the stamps land, the receipts count up once, the stations settle as they arrive, and the section headline rises line by line.

## Do's and Don'ts

### Do:

- **Do** take every component from `bottega-ui` and draw it as the package's DESIGN.md says; only the workshop around it belongs to this file.
- **Do** make every commission from theme tokens alone; a style that only one commission needs is a bug.
- **Do** repeat the order form's grammar (labels over values on rules, tick boxes, perforations, job numbers, stamps) wherever the job appears.
- **Do** set display headlines at weight 800, line-height 0.92 or tighter, letter-spacing -0.04em.
- **Do** read every figure on the ticket, the stamps and the stations from the package facts.

### Don't:

- **Don't** add a hue. Stamps are ink; the commissions' colours stay on the bench.
- **Don't** reach for the craft costume: wood, kraft, paper texture, hand lettering, tilted tags, string.
- **Don't** separate surfaces with shadows, blurs or gradients; use ground, border and perforation.
- **Don't** put a kicker or eyebrow above a headline, set capitals tracked, or set anything under 14px.
- **Don't** treat the About page's default half (the Outfit face, a gradient headline, glass cards on a soft glow over a faint grid) as part of this system. It is a deliberate quotation of a generic site, ended by the line.
