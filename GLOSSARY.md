# bottega-ui site

The site that introduces, documents and shows off the `bottega-ui` package. The package's own words (family, primitive, composition, line, stop, forward action, AI slop) are defined in `GLOSSARY.md` of `kcaparas1630/bottega-ui` and mean the same here.

## Language

**Site map**:
The list of the site's pages, the families and the links that leave the site, which navigation, search, the pager and `llms.txt` all read.
_Avoid_: Routes, nav config

**Package facts**:
Figures and limits recorded for the installed version of the package, such as its test count, which the site refuses to show for any other version.
_Avoid_: Stats, constants

**Family page**:
The docs page for one family: its intro, every state live, how to use it, its props and its keys.
_Avoid_: Component page, docs entry

**Social card**:
The 1200×630 image a link preview shows when the home page or a family page is shared, drawn on the ink stage at build time.
_Avoid_: OG image, share image, thumbnail

**Specimen**:
One state of a component, rendered live on a family page under a heading that names the state.
_Avoid_: Example, demo, story

**Plain-text twin**:
The Markdown version of a page, served at the page's address with `.md` added and drawn from the same data.
The functions that write it are named after the format, such as `familyMarkdown`.
_Avoid_: Raw page, export

**Outline**:
The list of a family page's sections, beside it on wide screens and folded under its title on narrow ones, marking the section being read.
_Avoid_: Table of contents, TOC

**Default example**:
A small drawn scene on the About page beside one of the default look's arguments, such as weeks of work by hand, which plays once its words are read.
_Avoid_: Specimen (that is a state on a family page), illustration

**Token editor**:
The Make it yours page, where a visitor changes the package's tokens, sees a preview restyle and copies the CSS.
_Avoid_: Playground, theme builder

**Preview**:
The part of the token editor that restyles; the rest of the site keeps the house values.
_Avoid_: Sandbox, canvas

**Sheet**:
The menu on screens narrower than the docs sidebar: it rises from the bottom on a phone and slides in from the left on a tablet.
_Avoid_: Drawer, mobile menu

**Release note**:
One change in the package's changelog, filed under the family it changes, with its first sentence as its summary.
_Avoid_: Entry, changeset (the package's word for the file that becomes a note)

**Commission**:
One of the four looks on the home page's bench, made from the same components by theme tokens alone, each with a client and a piece such as a table booking.
_Avoid_: Theme, skin, variant

**Job ticket**:
The order form above the commission on the home page: the visitor ticks a client, and its fields list what that look is made of.
_Avoid_: Picker, spec sheet, tag

**Station**:
One stop of the job on the home page, such as Inspection, holding the evidence for one claim and its stamp.
_Avoid_: Feature, pillar, reason

**Stamp**:
The ink mark a station sets once the visitor reaches it, and the Pass mark on the job ticket.
_Avoid_: Badge, seal

**Collection desk**:
The home page's close: Get started, the install command, a first component in code and the links onward.
_Avoid_: CTA, footer

**Receipt**:
One of the package's own figures, such as browser tests, shown at the Inspection station instead of testimonials.
_Avoid_: Stat, metric, social proof

**Agent lesson**:
The Markdown that Teach your agent copies: Getting started, then the `llms.txt` address as the index of every other page. Served at `/agent-lesson.md`.
_Avoid_: Prompt, brief, briefing
