import { type Composition, compositionsSource } from "../model/compositions";
import { CompositionSlot } from "./composition-slot";

function WindowBar({ caption }: { caption: string }) {
  return (
    <div className="flex h-10 items-center justify-between border-b-2 border-disabled-fill px-4">
      <span className="flex gap-2" aria-hidden="true">
        <span className="size-3 rounded-full bg-disabled-fill" />
        <span className="size-3 rounded-full bg-disabled-fill" />
        <span className="size-3 rounded-full bg-disabled-fill" />
      </span>
      <span className="text-sm font-bold text-timetable-grey">{caption}</span>
    </div>
  );
}

export function CompositionSection({
  composition,
}: {
  composition: Composition;
}) {
  return (
    <section aria-labelledby={composition.id} className="grid gap-8">
      <div className="md:px-8">
        <h2
          id={composition.id}
          className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.92] font-extrabold tracking-[-0.04em] text-balance"
        >
          {composition.heading}
        </h2>
      </div>

      <div className="overflow-hidden rounded-[10px] border-2 border-sign-ink bg-panel-white text-sign-ink">
        <WindowBar caption={composition.caption} />
        <div className={`px-6 py-8 md:px-10 md:py-10 ${composition.reserve}`}>
          <CompositionSlot name={composition.name} />
        </div>
      </div>

      <div className="md:px-8">
        <div className="grid max-w-[40rem] content-start gap-4 text-lg leading-relaxed font-medium text-timetable-grey">
          <p>{composition.body}</p>
          <p>
            <span className="font-bold text-sign-ink">Uses: </span>
            {composition.uses}.
          </p>
          <a
            href={`${compositionsSource}/${composition.file}`}
            className="inline-flex min-h-11 w-fit items-center font-bold text-sign-ink underline decoration-2 underline-offset-4"
          >
            Read {composition.file} on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
