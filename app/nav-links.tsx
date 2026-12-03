"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export const destinations = [
  { href: "/about", label: "About" },
  { href: "/docs", label: "Docs" },
  { href: "/compositions", label: "Compositions" },
  { href: "/make-it-yours", label: "Make it yours" },
  { href: "/changelog", label: "Changelog" },
] as const;

/** The site's destinations, with the one the visitor is on marked as current. */
export function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex">
      {destinations.map((destination) => {
        const current = pathname.startsWith(destination.href);
        return (
          <li key={destination.href}>
            <Link
              href={destination.href}
              aria-current={current ? "page" : undefined}
              className={`inline-flex min-h-11 items-center rounded-control px-3 whitespace-nowrap underline-offset-[6px] transition-colors duration-(--motion-quick) hover:text-panel-white motion-reduce:transition-none ${current ? "text-panel-white underline decoration-line-yellow decoration-2" : "text-panel-white/75"}`}
            >
              {destination.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
