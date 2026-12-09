# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js with the App Router and React Server Components, Tailwind CSS v4, Bun as the package manager, deployed on Vercel. GSAP drives the site's choreographed motion only: smooth scrolling, the scroll-driven parts, and the figures counting up. It is fetched only when that motion first runs, never under reduced motion, and never enters the package. Chosen by the author.

The site installs `bottega-ui` from npm (`npm install bottega-ui`, `bottega-ui/styles.css`) and upgrades it like any host app. It never imports the package's source. The package lives in its own repository, `kcaparas1630/bottega-ui`.

## Users

The author first: Kent, who builds the package and uses the site to browse, check and show every component while building his own apps.

Developers second: strangers who find `bottega-ui` on npm or GitHub and decide whether to use it. The site is public and written for them from day one, but it is not promoted until the author decides the package meets his bar. Two kinds are targeted:

- **Vibe coders**, who build with an AI agent and expect the package to handle the design. They want a site they are proud of that does not look generated.
- **Individual developers** coming from other component libraries, who want a complete package and need to see what sets this one apart.

Small teams are not targeted yet.

Whoever they are, they should leave the home page believing three things, each shown, not claimed: it is easy to integrate; it is accessible and complete by keyboard; and it makes a look they would be proud of.

Coding agents third: the host developer's own agent, reading the site to install, customise or eject a component on the developer's behalf. The site does not run or host an agent.

## Product Purpose

The home of `bottega-ui`: it says what the package is and why it exists, proves it with the real components working, documents every component, and shows how to install, upgrade and eject.

Success is a developer who reaches the site understanding within one screen what makes `bottega-ui` different, and leaving able to install it or eject one component. For the author, success is a catalogue where every state of every component can be seen and judged before release.

## Positioning

We draw the line between default and designed. `bottega-ui` is a small set of React components designed to the last state, with a house design language of its own, motion built in and accessibility enforced by tests. It is installed and upgraded, not copied and forked, and any one component can be ejected when a host app needs its source.

It is not a large neutral kit, and the site says so plainly.

## Operating Context

- Read on desktop and on phones.
- Visited by developers comparing component libraries, by the author during development, and by coding agents fetching plain text.
- Its components arrive by upgrading the `bottega-ui` dependency; a new component appears on the site only after it is published.
- Ejecting uses the shadcn command-line tool, reading the component registry this site publishes.

## Capabilities and Constraints

Capabilities:

- A home page set in a workshop (ADR 0002): the visitor commissions one of four looks made from the same components by their theme tokens alone, then follows the job through the stations that prove it holds up.
- A "Teach your agent" button on Getting started and the home page that copies Getting started and the `llms.txt` address for the visitor's coding agent.
- An about page that tells the true story of why the package was made.
- Documentation: getting started (install, upgrade, eject), then one page per component family showing every state live.
- Compositions: hand-built screens made only from the package's components, such as a checkout and a settings form.
- A live token editor, where a visitor changes colour, type, radius and motion and watches every component restyle without ejecting, then copies the CSS.
- A changelog of every release.
- A component registry in the format the shadcn command-line tool reads, so ejecting a component is one command.
- An `llms.txt` and a plain-text version of every documentation page and the changelog, at the page's address with `.md` added, for coding agents.

Constraints:

- The site is built from the package's own components wherever one exists. It follows the package's house design language (DESIGN.md in `kcaparas1630/bottega-ui`).
- Scroll-driven motion runs on every device, phones included, and is switched off under reduced motion. Smooth scrolling runs only on the home page, which has no sticky panels, lightly on touch, and never under reduced motion. Keyboard scrolling, find in page and anchor links keep working everywhere.
- The site follows the same factory rules as the package repo, shaped for a site: lint rules, import boundaries, unit tests, real-browser tests with an accessibility scan of every page, and an AGENTS.md. Package-only rules (Changesets, the behaviour layer) do not apply.

Open decisions:

- The domain. The author will buy one; until then the site uses a temporary address, given as `kcaparas.bottega-ui.dev`, to be confirmed.
- A drag-and-drop canvas for composing screens from the components, with a properties panel. Planned after the token editor, not in the first version.

## Brand Commitments

- The package is `bottega-ui` on npm, unscoped. The site repository is `kcaparas1630/bottega-ui-site`.
- Tagline: "We draw the line." Subline: "Between default and designed."
- The voice is plain, confident and specific, the voice of someone who cares a little too much about a checkbox. Never hype.

## Evidence on Hand

Real evidence: the package's own test suite, screenshot comparisons and accessibility scans in `kcaparas1630/bottega-ui`, and its npm listing. Any number the site shows (tests, screenshot states, axe violations) comes from that repository at the time of writing and is kept up to date.

No testimonials, adopters, download counts, star counts or reviews exist. Future work must not fabricate any of them.

## Product Principles

1. **Show, don't claim.** Every claim on the site is backed by a working component or a number from the package's own checks.
2. **The site is the first host app.** It installs, upgrades and is built from the package exactly as a stranger's app would be, so its rough edges are the package's rough edges.
3. **Say what it isn't.** Scope is stated plainly; the site never pretends to be a large kit.
4. **True story only.** The about page, the receipts and the changelog are factual.
5. **Written for people and for agents.** Every documentation page and the changelog has a plain-text form an agent can read.

## Accessibility & Inclusion

WCAG 2.2 AA for every page, the same bar as the package. Reduced motion is honoured everywhere, including the scroll-driven story. Every page passes an automated accessibility scan before release, and the interactive pages get a manual screen-reader pass.
