import Link from "next/link";
import { pageNeighbours } from "@/shared/site-map";
import { ForwardArrow } from "@/shared/ui";

const neighbour =
  "group/page grid min-h-24 content-center gap-1.5 rounded-panel border-2 border-sign-ink bg-panel-white px-5 py-4 transition-colors duration-(--motion-quick) hover:bg-stone-ground focus-visible:focus-ring motion-reduce:transition-none";

export function DocumentationPager({ href }: { href: string }) {
  const { previous, next } = pageNeighbours(href);

  return (
    <nav
      aria-label="Previous and next pages"
      className="grid gap-4 border-t-2 border-sign-ink pt-8 sm:grid-cols-2"
    >
      {previous ? (
        <Link href={previous.href} rel="prev" className={neighbour}>
          <span className="flex items-center gap-2 text-[15px] font-bold text-timetable-grey">
            <ForwardArrow className="rotate-180 group-hover/page:-translate-x-(--motion-arrow-depart)" />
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
          className={`${neighbour} justify-items-end text-right`}
        >
          <span className="flex items-center gap-2 text-[15px] font-bold text-timetable-grey">
            Next
            <ForwardArrow className="group-hover/page:translate-x-(--motion-arrow-depart)" />
          </span>
          <span className="text-2xl font-extrabold tracking-[-0.02em]">
            {next.label}
          </span>
        </Link>
      )}
    </nav>
  );
}
