"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isCurrentPage, type Page, sitePages } from "@/shared/site-map";

const gettingStarted = sitePages.filter((page) => page.group === "docs");
const familyPages = sitePages.filter((page) => page.group === "components");

function SidebarLink({ page, pathname }: { page: Page; pathname: string }) {
  const current = isCurrentPage(page.href, pathname);

  return (
    <Link
      href={page.href}
      aria-current={current ? "page" : undefined}
      className={`flex min-h-11 items-center rounded-control px-3 text-base font-bold transition-colors duration-(--motion-quick) hover:bg-stone-ground hover:text-sign-ink focus-visible:focus-ring motion-reduce:transition-none lg:hover:bg-panel-white ${current ? "bg-stone-ground text-sign-ink lg:bg-panel-white" : "text-timetable-grey"}`}
    >
      {page.label}
    </Link>
  );
}

export function DocumentationSidebar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Docs"
      className="hidden lg:sticky lg:top-8 lg:block lg:self-start"
    >
      <div className="grid gap-6">
        {gettingStarted.map((page) => (
          <SidebarLink key={page.href} page={page} pathname={pathname} />
        ))}

        <div className="grid gap-2">
          <h2 className="px-3 text-sm font-extrabold text-sign-ink">
            Components
          </h2>
          <ul className="grid gap-0.5">
            {familyPages.map((page) => (
              <li key={page.href}>
                <SidebarLink page={page} pathname={pathname} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
