import type { Heading } from "../model/outline";

export function OutlineLinks({
  outline,
  current,
}: {
  outline: readonly Heading[];
  current: string | undefined;
}) {
  return outline.map((heading) => (
    <li key={heading.id}>
      <a
        href={`#${heading.id}`}
        aria-current={heading.id === current ? "location" : undefined}
        className={`flex min-h-10 items-center rounded-control text-timetable-grey hover:bg-panel-white hover:text-sign-ink focus-visible:focus-ring aria-[current=location]:bg-panel-white aria-[current=location]:text-sign-ink ${heading.level === 2 ? "px-3 text-base font-bold" : "pr-3 pl-7 text-[15px] font-medium"}`}
      >
        {heading.label}
      </a>
    </li>
  ));
}
