# bottega-ui site

Read these before writing code. They are the only prose in this repo; everything else is in the code, the tests and the tool configs.

- [GLOSSARY.md](GLOSSARY.md): what the site's words mean. Use them exactly.
- [PRODUCT.md](PRODUCT.md): who the site is for and what it must keep true.
- [DESIGN.md](DESIGN.md): the site's design language. Impeccable owns it and `.impeccable/`; run Impeccable for any change to how the site looks or moves.
- [docs/adr/](docs/adr/): decisions already made and what was rejected. Do not work against one; propose a new one.
- [docs/principles/catalogue-site.md](docs/principles/catalogue-site.md): rules a reviewer checks. Read it before adding or changing anything under `app/` or `src/`.
- [docs/principles/copy.md](docs/principles/copy.md): what the site may say and which sections earn a place. Read it before changing any words a visitor reads.

## Commands

- `bun install`
- `bun run dev`
- `bun run fix`: format and apply lint fixes. Run it before `bun run check`.
- `bun run check`: everything a pull request must pass: format, lint, types, import boundaries, unit tests and the build.
- `bun run test`: Vitest. `bunx vitest run <path>` for one file.
- `bun run test:browser`: every page in a real browser, on a phone and a desktop, with an accessibility scan. It builds and serves the site on port 4340.

## How work moves

- Work comes from a GitHub issue. Plans and specs are never written to files.
- Agents open pull requests and never merge them.
- The site uses the package the way a host app does: through `bottega-ui` and its entry points only.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
