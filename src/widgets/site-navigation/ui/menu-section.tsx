import Link from "next/link";
import { isCurrentPage, type Page } from "@/shared/site-map";
import { LeavesSiteIcon } from "./icons";

const row =
  "flex min-h-11 items-center gap-2 rounded-control px-3 text-lg font-bold hover:bg-stone-ground focus-visible:focus-ring aria-[current=page]:bg-stone-ground";

export function MenuSection({
  heading,
  pages,
  pathname,
  onChoose,
}: {
  heading: string;
  pages: readonly Page[];
  pathname: string;
  onChoose: () => void;
}) {
  if (pages.length === 0) return null;

  return (
    <>
      <h2 className="px-3 pt-5 pb-1 text-sm font-bold text-timetable-grey">
        {heading}
      </h2>
      <ul>
        {pages.map((page) => (
          <li key={page.href}>
            {page.group === "elsewhere" ? (
              <a href={page.href} className={row}>
                {page.label}
                <LeavesSiteIcon />
              </a>
            ) : (
              <Link
                href={page.href}
                aria-current={
                  isCurrentPage(page.href, pathname) ? "page" : undefined
                }
                className={row}
                onClick={onChoose}
              >
                {page.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
