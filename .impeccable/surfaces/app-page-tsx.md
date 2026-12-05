---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: []
---

# Home page

Scope: the site's home route only. Mode: persuade.

Audience and job: a developer arriving from npm or GitHub, comparing component libraries, who must understand within one screen what bottega-ui is and why it is different, then start. The author is the second visitor, judging the components in use.

Action: "Start building" (to getting started), with `npm install bottega-ui` copyable beside it. Proof: every component on the page is a live bottega-ui component; numbers come from the package repo; never reviews.

Sections after the hero, in order, each answering one of an early product's five questions (docs/principles/copy.md): one product window of live demos on stone under short labels (Every state: the Gift wrap checkbox in a mixed group; Motion: the three-stop stepper; Tested: the Continue to payment button with its focus and loading states); the receipts on the yellow drench with one upgrade line; the ink close, "Are you ready to make it yours?", holding the limits. The component catalogue lives on the Docs tab, not here.

Constraints: the switch and both checkout skins work by keyboard and screen reader; reduced motion makes the re-skin instant; WCAG 2.2 AA. The page loads with the switch on, showing the designed checkout in the first paint. The default skin is a deliberately generic kit, built from plain HTML, never from bottega-ui.

Open: Kent reviews the copy and spacing from the 2026-12-05 cut.

## Direction contract

THESIS: You draw the line yourself. One giant, working bottega-ui Switch on an ink stage flips a real checkout between a generic default kit and bottega-ui, so the claim "between default and designed" is something the visitor does, not reads. It refuses the scattered-specimen hero and any static before-and-after picture.

OWN-WORLD: The package's house language, on a bold stage (Kent's "bold stage, strict pieces"): Sign Ink grounds the hero and closing sections; Line Yellow is spent at sculpture scale on the switch, on the forward action, and once as a drench behind the receipts' numerals; Stone Ground and Panel White carry the selling sections; Schibsted Grotesk at 800 for display. The components themselves stay exactly as DESIGN.md designs them. Playful touches come from one sticker set at an angle, never from extra colours.

STORY: The visitor reads the claim, flips the switch, sees the designed checkout, flips to Default to see what the package replaces, tries the live demos, reads the receipts and the limits, then presses Get started or copies the install command.

FIRST VIEWPORT: An ink top bar (wordmark left, links centred, GitHub outlined right). On the ink stage, the left half holds "We draw the line." at billboard scale, the subline, one line of description, Start building and the copyable install command. The right half holds the giant switch (about a third of the screen wide, on arrival set to Designed) with the version sticker on its corner and "Default / Designed" with the hint "Switch to Default to see the same checkout with a default kit." beneath. A live checkout framed as an app window starts at the bottom edge.

FORM: The switch hero, chosen after a reference round (Playdate's one hero object with Linear's polish), replacing the scattered collection hero; first-round roll seed:2b4c15d30603cb85. Signature interaction: flipping the switch, whose thumb travels with the house travel timing, re-skins the live checkout between designed and default.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
