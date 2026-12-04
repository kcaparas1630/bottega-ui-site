"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { sitePages } from "@/shared/site-map";

const gettingStarted = sitePages.find((page) => page.group === "docs");
const familyPages = sitePages.filter((page) => page.group === "components");

function PageLink({
  href,
  label,
  current,
}: {
  href: string;
  label: string;
  current: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={`flex min-h-11 items-center rounded-control px-3 text-base font-bold transition-colors duration-(--motion-quick) hover:bg-stone-ground hover:text-sign-ink focus-visible:focus-ring motion-reduce:transition-none lg:hover:bg-panel-white ${current ? "bg-stone-ground text-sign-ink lg:bg-panel-white" : "text-timetable-grey"}`}
    >
      {label}
    </Link>
  );
}

/** The docs pages in two groups, with the one being read marked. */
function PageList({ pathname }: { pathname: string }) {
  return (
    <div className="grid gap-6">
      {gettingStarted && (
        <PageLink
          {...gettingStarted}
          current={pathname === gettingStarted.href}
        />
      )}
      <div className="grid gap-2">
        <h2 className="px-3 text-sm font-extrabold text-sign-ink">
          Components
        </h2>
        <ul className="grid gap-0.5">
          {familyPages.map((page) => (
            <li key={page.href}>
              <PageLink {...page} current={pathname === page.href} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/**
 * The docs sidebar: from lg it sits beside the page and stays in view. On
 * smaller screens the docs pages live in the site menu's Docs tab instead,
 * so there is one menu button, not two.
 */
export function DocsNavigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Docs"
      className="hidden lg:sticky lg:top-8 lg:block lg:self-start"
    >
      <PageList pathname={pathname} />
    </nav>
  );
}
