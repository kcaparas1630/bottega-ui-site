# The home page speaks as a workshop

The home page drew a line between a default kit and the package. It showed what the package replaces, not what a visitor would make with it, and its words read like every other component library's. Its visitors are vibe coders, who want the package to handle the design, and developers coming from other libraries, who want a complete package. Both need to see, on the first screen, that the package makes finished looks that are far apart and their own.

- The home page is a workshop, which is what _bottega_ means. The visitor is a client commissioning a piece. The page may use the workshop's words as the names of what it shows: commission, job ticket, station, stamp, collection.
- A workshop word is a label only when the block is that thing. The job ticket lists what a look is made of; a station holds the evidence for one claim; a stamp marks a station the visitor has reached. A workshop word used for colour alone is cut.
- The sections still answer the five questions in `docs/principles/copy.md`. The hero answers "What is it?" and "Show me." The stations answer "Does it hold up?" The collection desk answers "How do I start?" The limits, which answer "What can't it do?", are on Getting started, before the first step, and in `llms.txt`, not on the home page.
- Upgrading earns one station, Repairs, because staying current after install is part of whether the package holds up. It holds one release note and a link, not the mechanics.
- Every claim still sits beside its proof, every figure is read from the package facts, and the six tells stay banned. Comparisons with other libraries stay off.

## Considered Options

- **Keep the default-versus-designed hero.** Rejected because a visitor does not install a package for how its default button looks; they install it for what they will make.
- **A feature list or a grid of components.** Rejected because it reads like every library and does not show a finished look.
- **A comparison with other libraries.** Rejected for the reason the copy principle already gives: the page shows its own evidence and names nobody else.

## Consequences

- `docs/principles/copy.md` allows the workshop frame and the Repairs station.
- The glossary gains the workshop's words, and the words for the old hero go.
- The prototype that settled this is on the branch `ccr-bfae3b9e-lv0f35`, commit `e9faf1f`. It is never merged.
