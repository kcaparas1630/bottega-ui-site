"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isCurrentSection, sitePages } from "@/shared/site-map";

const headerPages = sitePages.filter(
  (page) => page.group === "site" && page.href !== "/",
);

export function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex">
      {headerPages.map((page) => {
        const current = isCurrentSection(page.href, pathname);

        return (
          <li key={page.href}>
            <Link
              href={page.href}
              aria-current={current ? "page" : undefined}
              className={`inline-flex min-h-11 items-center rounded-control px-3 whitespace-nowrap underline-offset-[6px] transition-colors duration-(--motion-quick) hover:text-panel-white motion-reduce:transition-none ${current ? "text-panel-white underline decoration-line-yellow decoration-2" : "text-panel-white/75"}`}
            >
              {page.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
