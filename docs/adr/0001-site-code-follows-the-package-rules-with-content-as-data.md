# Site code follows the package's rules, with content as data

The site was written fast and became hard to read: comments that restated the code, files of several hundred lines mixing data, logic and markup, and no blank lines between steps. This decides how its code is organised so that the rules are checked by tools rather than remembered.

- The site follows ADR 0004 (prose only for what code cannot say) and ADR 0005 (layered, one-way imports) of `kcaparas1630/bottega-ui`. `app/` holds routes only, each re-exporting from `src/`. `src/` has the layers `setup`, `screens`, `widgets`, `features` and `shared`. A slice is imported only through its `index.ts` and never imports a slice beside it in the same layer.
- Source files carry no comments, CSS included. A surprising piece of code is a named function, and a rule worth testing has a test whose title states it.
- Content is data. A family page's intro, usage, props and keys are a `FamilyContent` value; release notes record their family and summary; Getting started is a list of steps. The page and its plain-text twin at `<address>.md` are both drawn from that data, so they cannot disagree.
- Each family is its own screen, holding its content and specimens. A screen for all families, reached through one index, put every family's specimens into one shared chunk.
- What every family page shares, its frame, outline, pager and plain-text twin, is the `documentation-page` widget, since one screen cannot import another.
- A code sample is content. A comment inside a sample, such as the file it belongs in, is something the visitor reads, not a comment in the site's code.
- Regular expressions are not used to recognise a specific value, such as a postcode or a hex colour. A small named function that checks each character does it, with a test.

## Considered Options

- **Routes with their code beside them in `app/`.** The starting point. Rejected because a route folder grew into a mix of data, hooks and markup with no rule saying where anything goes.
- **One route for every family, `app/docs/[family]`.** Rejected because Next.js does not allow `dynamicParams` to be re-exported, and with cache components an unknown family then answers 200 instead of 404.
- **Hand-written plain text and `llms.txt`.** Rejected because they drift from the pages they describe.

## Consequences

- ESLint, dependency-cruiser and Prettier fail the check on a comment, a cross-layer import, a slice import that skips its index, or code in `app/`.
- Adding a family means a content file, a specimens file, a screen folder and two route files that re-export it.
- A page's words change in one place, and its plain text follows.
