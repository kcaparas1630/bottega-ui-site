import Link from "next/link";
import { pageNeighbours } from "@/shared/site-map";

function Arrow({ pointing }: { pointing: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className={`size-[18px] transition-[translate] duration-(--motion-quick) ease-(--ease-settle) motion-reduce:transition-none ${pointing === "left" ? "rotate-180 group-hover/page:-translate-x-(--motion-arrow-depart)" : "group-hover/page:translate-x-(--motion-arrow-depart)"}`}
    >
      <path
        d="M3 9h11.5M10 4.5 14.5 9 10 13.5"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const page =
  "group/page grid min-h-24 content-center gap-1.5 rounded-panel border-2 border-sign-ink bg-panel-white px-5 py-4 transition-colors duration-(--motion-quick) hover:bg-stone-ground focus-visible:focus-ring motion-reduce:transition-none";

/** The previous and next docs pages, as two large arrows at the foot of a page. */
export function DocsPager({ href }: { href: string }) {
  const { previous, next } = pageNeighbours(href);

  return (
    <nav
      aria-label="Previous and next pages"
      className="grid gap-4 border-t-2 border-sign-ink pt-8 sm:grid-cols-2"
    >
      {previous ? (
        <Link href={previous.href} rel="prev" className={page}>
          <span className="flex items-center gap-2 text-[15px] font-bold text-timetable-grey">
            <Arrow pointing="left" />
            Previous
          </span>
          <span className="text-2xl font-extrabold tracking-[-0.02em]">
            {previous.label}
          </span>
        </Link>
      ) : (
        <span aria-hidden="true" className="hidden sm:block" />
      )}
      {next && (
        <Link
          href={next.href}
          rel="next"
          className={`${page} justify-items-end text-right`}
        >
          <span className="flex items-center gap-2 text-[15px] font-bold text-timetable-grey">
            Next
            <Arrow pointing="right" />
          </span>
          <span className="text-2xl font-extrabold tracking-[-0.02em]">
            {next.label}
          </span>
        </Link>
      )}
    </nav>
  );
}
