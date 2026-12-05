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

**Look**:
How the home page's checkout is drawn: default, as a typical kit draws it, or designed, with the package.
_Avoid_: Theme, mode

**Live demo**:
A live component in the home page's live components window, under a short label, loaded when it scrolls near.
_Avoid_: Specimen (that is a state on a family page)

**Default example**:
A small drawn scene on the About page beside one of the default look's arguments, such as weeks of work by hand, which plays once its words are read.
_Avoid_: Specimen (that is a state on a family page), illustration

**Receipt**:
One of the package's own figures on the home page, such as passing tests, shown instead of testimonials.
_Avoid_: Stat, metric, social proof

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
