---
name: "bottega-ui-site"
description: The site layer over the bottega-ui house language. A bold stage of Sign Ink and drenched Line Yellow, billboard type, and strict pieces that stay exactly as the package draws them.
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
    fontSize: "clamp(2.25rem, 3.8vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  headline-promise:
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
  sticker:
    backgroundColor: "{colors.panel-white}"
    textColor: "{colors.sign-ink}"
    rounded: "{rounded.panel}"
    padding: "10px 16px"
  demo-panel:
    backgroundColor: "{colors.panel-white}"
    textColor: "{colors.sign-ink}"
    rounded: "{rounded.panel}"
    padding: "40px"
---

# Design System: bottega-ui-site

## Overview

**Creative North Star: "Bold Stage, Strict Pieces"**

The site is the package's first host app, and it wears the package's house language unchanged: Schibsted Grotesk, the stone and ink palette, one yellow, 2px ink borders, flat surfaces and the depart, travel, arrive motion grammar. Every component on it is a live `bottega-ui` component drawn exactly as [the package's DESIGN.md](https://github.com/kcaparas1630/bottega-ui/blob/main/DESIGN.md) designs it. This file does not repeat those rules. It records only what the site adds around the pieces: the stage they stand on.

The stage is loud where the pieces are strict. Sign Ink grounds the hero, the three promises and the close, and the close runs straight into an ink footer. Line Yellow, which the package spends on one forward action per screen, is spent here at sculpture scale twice: as the lit line of a giant working Switch, and as a drenched section ground behind the receipts, where the package's own numbers are set as display numerals. Display type is set at billboard scale, weight 800, tracked tight. Stone Ground and Panel White carry the reading sections between the two ink bookends. Playfulness comes from one angled sticker, never from an extra colour.

The hero's job is to let the visitor draw the line themselves: a framed product window straddles the seam between the ink stage and the stone page. It opens on the designed checkout, server-rendered in the first paint, and flipping the Switch to Default re-skins it as a generic kit, so the visitor sees what the package replaces.

**Key Characteristics:**

- Ink bookends: the top bar and hero, then the close and footer, are one continuous Sign Ink field each.
- One drenched Line Yellow section, the receipts; nothing yellow is placed on it, and it holds no buttons.
- Billboard display type: weight 800, line-height 0.86 to 0.92, letter-spacing -0.04em.
- One giant scaled Switch as the hero object, about a third of the viewport wide on desktop.
- One angled sticker, rotated 9deg, on the hero object's corner.
- The product window crosses the ink and stone seam.
- No colour the package does not define; on ink, secondary tones are white at reduced opacity.

## Colors

The package palette, used in larger fields: ink and yellow become grounds, not only edges and actions.

### Primary

- **Line Yellow**: the giant Switch's lit line, the drenched receipts section, and the Get started action. Hover deepens to **Yellow Deep**.

### Neutral

- **Sign Ink**: the stage. Top bar, hero, close and footer grounds; all text on light grounds; every border on light grounds.
- **Stone Ground**: the page ground for reading sections.
- **Panel White**: demo panels, the product window, the sticker, and primary text on ink.
- **Timetable Grey**: lead and body copy on stone; the product window's caption; the sticker's second line.
- **Ahead Grey**: the giant Switch's line when off.
- **Disabled Fill**: the product window's chrome rule and its three window dots.
- **On-ink tones**: secondary copy on ink is white at 70%, links at 75%, outlines at 40%, the unselected Default or Designed word at 60% (80% on hover), and the footer rule at 15%. Body copy on the yellow drench is ink at 80%. Body copy beside the promise demos on ink is white at 70%.

### Named Rules

**The Bookend Rule.** Sign Ink is a stage, not a surface for panels. It opens the page (top bar into hero) and closes it (close section into footer, with no stone gap between them). The selling sections between the bookends sit on Stone Ground.

**The One Drench Rule.** A page carries at most one Line Yellow section ground. Nothing yellow is placed on the yellow, and no button sits on it: its numerals, rules and one text link are ink.

**The Stage Inversion Rule.** On Sign Ink, yellow needs no ink edge: the ink is its edge. Outlines on ink are white at 40%, and the focus ring inverts to an ink gap with a white ring.

**The No New Colour Rule.** The site adds no hue. Secondary tones on ink and yellow come from the package's ink and white at reduced opacity.

## Typography

**Display Font:** Schibsted Grotesk (with system-ui, sans-serif), served by `bottega-ui/styles.css`
**Body Font:** Schibsted Grotesk
**Label/Mono Font:** the system monospace stack, for install commands only

**Character:** one grotesque doing everything, pushed to weight 800 and negative tracking for display so headlines read like a poster, while body copy stays at 500 and relaxed leading.

### Hierarchy

- **Display Billboard** (800, clamp(3.5rem, 7.4vw, 6rem), 0.88): the hero claim, once per page, on one line from desktop widths. 6rem is the ceiling, so the claim stays a headline rather than a picture of one.
- **Display Close** (800, clamp(3rem, 6.5vw, 5.5rem), 0.9): the closing question on ink.
- **Headline** (800, clamp(2.5rem, 5vw, 4.5rem), 0.92): section headlines, a clear step below the claim.
- **Headline Promise** (800, clamp(2.25rem, 3.8vw, 3.5rem), 0.92): the three promise headlines on ink, one step down so the live demo beside them holds its weight.
- **Subline** (700, clamp(1.375rem, 2.2vw, 1.875rem)): the tagline's second line, white at 70%.
- **Title** (800, 1.5rem, -0.02em): step and item titles.
- **Lead** (500, 1.25rem, 1.625): a section's one explanatory paragraph, max about 38rem.
- **Body** (500, 1.125rem or 1rem, 1.625): supporting copy.
- **Label** (700, 15px): navigation, captions, the switch hint.
- **Command** (400, 15px, monospace): install commands only.

### Named Rules

**The Billboard Rule.** Display headlines are weight 800, line-height 0.92 or tighter, letter-spacing -0.04em, and wrap with `text-wrap: balance`.

**The Package Floor Rule.** The package's Glance and Sentence Case rules hold on the stage: nothing under 14px, no tracked capitals, no kickers above headlines.

## Layout

Full-bleed bands stacked vertically: the ink stage with the product window on the seam, an ink band holding one product window of live components (three columns on wide screens, a snapping swipe row on phones), one yellow drench for the receipts, and the ink close holding the limits, running into the footer. No cards in a grid; sections are wide single columns or two-column splits, and several live components share one product window rather than a panel each.

Two gutters. The **stage gutter** (24px, 56px from md) aligns the top bar, the hero and the product window. The **reading gutter** (36px, 88px from md) indents the selling sections, the close and the footer, so copy sits inside the frame the stage draws.

The home page is short on purpose: 48px to 64px of vertical padding per band, so the whole page fits in about three to four phone screens. Reading copy is held to about 34rem to 44rem.

The hero is a two-column grid from lg: claim, subline, description and actions on the left; the Switch spanning both rows on the right, vertically centred. Below lg the Switch stacks under the claim at nearly full width. The promises alternate text and demo sides from lg.

**The Seam Rule.** The product window straddles the ink and stone seam: an ink band fills the top half of its row behind it, so the window reads as lifted off the stage onto the page without a shadow.

## Elevation & Depth

Flat, as the package requires. Depth on the site comes from three devices: tonal grounds (ink against stone against yellow), 2px ink borders, and the seam the product window crosses. The one shadow is on the phone's floating menu button. No blurs or gradients outside the quotations listed under Don't.

### Shadow Vocabulary

- **Sticker keyline** (`box-shadow: 0 0 0 3px #ffffff`): a solid white ring outside the sticker's ink border so it reads cleanly over the yellow line. It is a second border, not elevation.
- **Focus ring on light** (`0 0 0 3px #ffffff, 0 0 0 6px #171715`): the package's ring, applied to plain links.
- **Focus ring on ink** (`0 0 0 4px #171715, 0 0 0 8px #ffffff`): the inverted ring for the giant Switch.
- **Floating menu button** (`0 6px 18px rgb(23 23 21 / 0.3)`): the one true shadow, on the phone's floating menu button, so it reads above whatever content passes under it.

## Shapes

The package's tight radii throughout: tag 3px, control 4px, panel 6px. The one larger corner is the product window at 10px, so it reads as an app window rather than a panel. The Switch is fully round, as the package draws it. The one non-orthogonal shape on the site is the sticker, rotated 9deg; nothing else is angled.

## Components

The components themselves are `bottega-ui` and follow the package's DESIGN.md. The site's own pieces:

### Get started (the forward action)

- **Shape:** control radius (4px), 48px tall, 22px side padding, 2px ink border.
- **Default:** Line Yellow ground, ink label at 700, a stroked arrow that departs 3px on hover.
- **Hover / Active:** Yellow Deep; pressed turns ink with a white label and drops 1px. Transitions use the package's quick timing and settle curve; none under reduced motion.

### Copy command

- **Style:** a 48px row holding the command in monospace and a Copy button at the tag radius. Two tones: on stone, a white field with a 2px ink border; on ink, a transparent field with a 40% white border.
- **State:** the button reads "Copied" for 2 seconds and announces it through a status region.

### Navigation

- **Top bar:** 72px Sign Ink bar; wordmark left at 800, destinations centred at 15px bold in white at 75% rising to full white on hover, GitHub right as a 2px outlined tag.
- **Below lg:** the menu is a sheet. On a phone a round ink button floats at the bottom right, steps aside while the page scrolls down, and opens a sheet that rises from the bottom and closes when dragged down. On a tablet a panel icon in the top bar opens a sheet that slides in from the left. The sheet searches every page and groups them by site, docs, components and links that leave the site.
- **Docs, from lg:** a sticky sidebar lists Getting started and every family; the current page takes the panel-white fill. Family pages carry an outline of their sections, a rail beside them from xl and a fold-out under the title below it, marking the section being read. Each docs page ends with previous and next tiles.

### The giant Switch (signature)

The package's Switch, scaled from one variable: the line is about a quarter of the viewport wide on desktop (clamp(14rem, 26vw, 24rem)), beside the subline, and 11rem on phones, 0.52 of that tall, with the thumb at 0.44 travelling 0.48. Off is Ahead Grey, on is Line Yellow, with no border on ink. Its thumb stays white and slides at one steady speed (300ms, linear), set firmly because the package speeds transitions up while a switch is pressed and a tap counts as a press. Beneath it, "Default" and "Designed" swap between full white and 60% white, with a one-line hint.

### The sticker

One per page, on the corner of the hero object: Panel White, 3px ink border, panel radius, a white keyline, rotated 9deg. Two lines, the version at 800 and a grey second line. It is decorative and never takes pointer events.

### The product window

A white frame with a 2px ink border and 10px corners, a 40px chrome row with three Disabled Fill dots and a right-aligned caption naming what is inside, then the content at 40px padding. It holds live components, never a picture of them. On a flip the outgoing look's pieces rise 32px and fade out in turn, then the incoming look's pieces rise 56px into place, one after another; both looks share one grid cell so the window never changes height. Under reduced motion the looks simply swap.

### Demo panel

Panel White, 2px ink border, panel radius, 24px to 40px padding. Holds one live `bottega-ui` composition on the ink promises section; on ink it needs no border.

### Step rule

Numbered steps sit under a 2px ink rule across the top, title at 800, body in Timetable Grey, optional copy command beneath.

### Footer

Continues the ink close with no break: a 15% white rule, the wordmark at display scale, one line of tagline in white at 70%, and links at 75% that underline on hover.

## Do's and Don'ts

### Do:

- **Do** take every component from `bottega-ui` and draw it as the package's DESIGN.md says; only the stage around it belongs to this file.
- **Do** bookend a page with Sign Ink: ink top bar into an ink hero, ink close into an ink footer.
- **Do** set display headlines at weight 800, line-height 0.92 or tighter, letter-spacing -0.04em.
- **Do** keep the yellow drench for the receipts: ink numerals, ink rules, no buttons.
- **Do** show live, working components in panels and windows; the window caption says what is in it.
- **Do** use white at reduced opacity for secondary tones on ink (70% copy, 75% links, 40% outlines).

### Don't:

- **Don't** add a hue. The site's palette is the package's palette.
- **Don't** use more than one yellow drench, one sticker or one billboard headline per page.
- **Don't** separate surfaces with shadows, blurs or gradients; use ground, border and seam.
- **Don't** restyle a `bottega-ui` component to suit the stage beyond scaling it through its class slots, as the hero does with the Switch.
- **Don't** put a kicker or eyebrow above a headline, or set anything under 14px.
- **Don't** treat the default checkout's values (Arial, 13px grey labels, a bright blue button, soft drop shadows) as part of this system. They are a deliberate quotation of a generic kit, used only as the foil the Switch flips to. The About page's default half (the Outfit face, a gradient headline, glass cards on a soft glow over a faint grid) is the same kind of quotation, ended by the line.
