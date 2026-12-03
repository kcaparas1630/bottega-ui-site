"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { familyHref, families } from "./families";

const pages = [
  { href: "/docs", name: "Getting started" },
  ...families.map((family) => ({
    href: familyHref(family.slug),
    name: family.name,
  })),
];

/**
 * The docs pages, with the one being read marked. A wrapping row of links on
 * phones, a column beside the page from lg, and no script needed to open it.
 */
export function DocsNavigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Docs"
      className="border-b-2 border-disabled-fill pb-4 lg:sticky lg:top-8 lg:self-start lg:border-b-0 lg:pb-0"
    >
      <ul className="-mx-2 flex flex-wrap gap-x-1 text-[15px] font-bold lg:mx-0 lg:grid">
        {pages.map((page, index) => {
          const current = pathname === page.href;
          return (
            <li
              key={page.href}
              className={
                index === 1
                  ? "lg:mt-3 lg:border-t-2 lg:border-disabled-fill lg:pt-3"
                  : undefined
              }
            >
              <Link
                href={page.href}
                aria-current={current ? "page" : undefined}
                className={`inline-flex min-h-11 items-center rounded-control px-2 underline-offset-[6px] transition-colors duration-(--motion-quick) hover:text-sign-ink motion-reduce:transition-none lg:px-0 ${current ? "text-sign-ink underline decoration-2" : "text-timetable-grey"}`}
              >
                {page.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
