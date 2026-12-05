import Link from "next/link";
import { SiteSearch } from "@/features/search-pages";
import { packageRepository } from "@/shared/site-map";
import { NavLinks } from "./nav-links";
import { SiteMenu } from "./site-menu";

export function SiteNavigation() {
  return (
    <header className="relative z-40 bg-sign-ink text-panel-white">
      <a
        href="#content"
        className="absolute top-3 left-3 z-50 -translate-y-24 rounded-control bg-line-yellow px-4 py-3 text-base font-bold text-sign-ink focus-visible:translate-y-0"
      >
        Skip to content
      </a>

      <nav
        aria-label="Site"
        className="relative flex h-[72px] items-center px-6 text-[15px] font-bold md:px-14"
      >
        <SiteMenu />
        <Link
          href="/"
          className="mr-auto inline-flex min-h-11 items-center text-xl font-extrabold tracking-[-0.02em]"
        >
          bottega-ui
        </Link>
        <NavLinks />
        <SiteSearch />
        <a
          href={packageRepository}
          className="ml-3 hidden h-11 items-center rounded-tag border-2 border-panel-white/40 px-3 transition-colors duration-(--motion-quick) hover:border-panel-white lg:inline-flex"
        >
          GitHub
        </a>
      </nav>
    </header>
  );
}
