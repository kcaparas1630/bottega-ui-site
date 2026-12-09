import { groupNotesByFamily } from "../model/group-notes";
import type { ReleasePart as Part } from "@/shared/package-facts";
import { ReleaseNote } from "./release-note";

export function releaseId(version: string) {
  return `release-${version}`;
}

function partId(version: string, heading: string) {
  return `${releaseId(version)}-${heading.toLowerCase().replaceAll(" ", "-")}`;
}

export function ReleasePart({
  version,
  part,
}: {
  version: string;
  part: Part;
}) {
  const id = partId(version, part.heading);

  return (
    <section
      aria-labelledby={`${releaseId(version)} ${id}`}
      className="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16"
    >
      <h3
        id={id}
        className="text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-extrabold tracking-[-0.03em] lg:sticky lg:top-8 lg:self-start"
      >
        {part.heading}
      </h3>
      <div className="grid min-w-0 gap-10">
        {groupNotesByFamily(part.notes).map((group) => (
          <section
            key={group.name}
            aria-label={`${version} ${part.heading}: ${group.name}`}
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
                <ReleaseNote key={note.commit} note={note} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
