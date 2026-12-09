import { packageRepository } from "@/shared/site-map";
import type { Note } from "@/shared/package-facts";
import { NoteText } from "./note-text";

function FullNote({ details }: { details: readonly string[] }) {
  return (
    <details className="group">
      <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 font-bold text-sign-ink underline decoration-2 underline-offset-4 focus-visible:focus-ring [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">Full note</span>
        <span className="hidden group-open:inline">Less</span>
      </summary>
      <div className="grid gap-3 pt-2">
        {details.map((paragraph) => (
          <p key={paragraph}>
            <NoteText text={paragraph} />
          </p>
        ))}
      </div>
    </details>
  );
}

export function ReleaseNote({ note }: { note: Note }) {
  return (
    <li className="grid max-w-[44rem] gap-1 border-t-2 border-disabled-fill pt-4 text-lg leading-relaxed font-medium text-timetable-grey [overflow-wrap:anywhere]">
      <p className="text-sign-ink">
        <NoteText text={note.summary} />
      </p>
      {note.details.length > 0 && <FullNote details={note.details} />}
      <a
        href={`${packageRepository}/commit/${note.commit}`}
        className="inline-flex min-h-11 w-fit items-center font-mono text-[15px] text-timetable-grey hover:text-sign-ink hover:underline focus-visible:focus-ring"
      >
        <span className="sr-only">Commit </span>
        {note.commit}
      </a>
    </li>
  );
}
