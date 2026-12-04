import type { Metadata } from "next";
import { families } from "../docs/families";
import { readReleases, type Note } from "./releases";

export const metadata: Metadata = {
  title: "Changelog · bottega-ui",
  description:
    "Every release of bottega-ui and what changed in it, newest first.",
};

const repository = "https://github.com/kcaparas1630/bottega-ui";

/** A note's text, with its `backticked` names set as code. */
function NoteText({ text }: { text: string }) {
  return text.split("`").map((piece, index) =>
    index % 2 === 1 ? (
      <code key={index} className="font-mono text-[0.9em] text-sign-ink">
        {piece}
      </code>
    ) : (
      piece
    ),
  );
}

/** A note's first sentence, and the rest of it. */
function splitNote(paragraphs: readonly string[]) {
  const [first = "", ...others] = paragraphs;
  const end = /[.!?](?=\s+[A-Z`"(])/.exec(first);
  if (!end) return { lead: first, rest: others };
  const cut = end.index + 1;
  const remainder = first.slice(cut).trim();
  return {
    lead: first.slice(0, cut),
    rest: remainder ? [remainder, ...others] : others,
  };
}

/**
 * A note shows its first sentence; the rest of its words sit behind a
 * "Full note" disclosure, unchanged, so the release reads as a list.
 */
function NoteBody({ paragraphs }: { paragraphs: readonly string[] }) {
  const { lead, rest } = splitNote(paragraphs);

  return (
    <>
      <p className="text-sign-ink">
        <NoteText text={lead} />
      </p>
      {rest.length > 0 && (
        <details className="group">
          <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 font-bold text-sign-ink underline decoration-2 underline-offset-4 focus-visible:focus-ring [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Full note</span>
            <span className="hidden group-open:inline">Less</span>
          </summary>
          <div className="grid gap-3 pt-2">
            {rest.map((paragraph, index) => (
              <p key={index}>
                <NoteText text={paragraph} />
              </p>
            ))}
          </div>
        </details>
      )}
    </>
  );
}

/**
 * Which family a note is about: the one whose component the note names
 * first. Notes about none of them, such as tokens or tooling, are grouped as
 * "Everything else".
 */
function familyOfNote(note: Note) {
  const text = note.paragraphs.join(" ");
  let found: { name: string; at: number } | undefined;
  for (const family of families) {
    for (const component of family.components) {
      const at = new RegExp(String.raw`\b${component}\b`).exec(text)?.index;
      if (at !== undefined && (found === undefined || at < found.at)) {
        found = { name: family.name, at };
      }
    }
  }
  return found?.name ?? "Everything else";
}

/** A part's notes in groups, in the order the docs list the families. */
function groupNotes(notes: readonly Note[]) {
  const order = [...families.map((family) => family.name), "Everything else"];
  const groups = new Map<string, Note[]>();
  for (const note of notes) {
    const name = familyOfNote(note);
    groups.set(name, [...(groups.get(name) ?? []), note]);
  }
  return order
    .filter((name) => groups.has(name))
    .map((name) => ({ name, notes: groups.get(name) ?? [] }));
}

export default function Changelog() {
  const { releases } = readReleases();

  return (
    <main
      id="content"
      tabIndex={-1}
      className="px-6 pt-20 pb-32 outline-none md:px-[88px]"
    >
      <div className="grid max-w-6xl gap-16">
        <header className="grid max-w-[46rem] gap-6">
          <h1 className="text-[clamp(3rem,7vw,5.5rem)] leading-[0.9] font-extrabold tracking-[-0.04em]">
            Changelog
          </h1>
          <p className="text-xl leading-relaxed font-medium text-timetable-grey">
            Every release of bottega-ui, newest first. These are the
            package&apos;s own release notes, copied unchanged from its
            CHANGELOG.md. Each note names the commit that made the change.
          </p>
          <ul className="flex flex-wrap gap-x-8 gap-y-2 text-lg font-bold">
            <li>
              <a
                href={`${repository}/blob/main/packages/ui/CHANGELOG.md`}
                className="inline-flex min-h-11 items-center underline decoration-2 underline-offset-4"
              >
                The changelog on GitHub
              </a>
            </li>
            <li>
              <a
                href="https://www.npmjs.com/package/bottega-ui"
                className="inline-flex min-h-11 items-center underline decoration-2 underline-offset-4"
              >
                bottega-ui on npm
              </a>
            </li>
          </ul>
        </header>

        {releases.map((release) => (
          <section
            key={release.version}
            aria-labelledby={`release-${release.version}`}
            className="grid gap-12 border-t-2 border-sign-ink pt-8"
          >
            <h2
              id={`release-${release.version}`}
              className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.92] font-extrabold tracking-[-0.04em] tabular-nums"
            >
              {release.version}
            </h2>
            {release.parts.map((part) => (
              <section
                key={part.heading}
                aria-labelledby={`release-${release.version}-${part.heading.toLowerCase().replaceAll(" ", "-")}`}
                className="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16"
              >
                <h3
                  id={`release-${release.version}-${part.heading.toLowerCase().replaceAll(" ", "-")}`}
                  className="text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-extrabold tracking-[-0.03em] lg:sticky lg:top-8 lg:self-start"
                >
                  {part.heading}
                </h3>
                <div className="grid min-w-0 gap-10">
                  {groupNotes(part.notes).map((group) => (
                    <section
                      key={group.name}
                      aria-label={`${part.heading}: ${group.name}`}
                      className="grid gap-3"
                    >
                      <h4 className="text-xl font-extrabold">
                        {group.name}{" "}
                        <span className="font-medium text-timetable-grey">
                          · {group.notes.length}{" "}
                          {group.notes.length === 1 ? "change" : "changes"}
                        </span>
                      </h4>
                      <ul className="grid gap-4">
                        {group.notes.map((note) => (
                          <li
                            key={note.commit}
                            className="grid max-w-[44rem] gap-1 border-t-2 border-disabled-fill pt-4 text-lg leading-relaxed font-medium text-timetable-grey [overflow-wrap:anywhere]"
                          >
                            <NoteBody paragraphs={note.paragraphs} />
                            <a
                              href={`${repository}/commit/${note.commit}`}
                              className="inline-flex min-h-11 w-fit items-center font-mono text-[15px] text-timetable-grey hover:text-sign-ink hover:underline focus-visible:focus-ring"
                            >
                              <span className="sr-only">Commit </span>
                              {note.commit}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              </section>
            ))}
          </section>
        ))}
      </div>
    </main>
  );
}
