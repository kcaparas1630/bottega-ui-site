import Link from "next/link";
import { MobileMenu } from "./mobile-menu";

const destinations = [
  { href: "/about", label: "About" },
  { href: "/docs", label: "Components" },
  { href: "/compositions", label: "Compositions" },
  { href: "/make-it-yours", label: "Make it yours" },
  { href: "/changelog", label: "Changelog" },
];

export function SiteNavigation() {
  return (
    <header className="relative z-40 bg-sign-ink text-panel-white">
      <nav
        aria-label="Site"
        className="relative flex h-[72px] items-center px-6 text-[15px] font-bold md:px-14"
      >
        <Link
          href="/"
          className="mr-auto inline-flex min-h-11 items-center text-xl font-extrabold tracking-[-0.02em]"
        >
          bottega-ui
        </Link>
        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex">
          {destinations.map((destination) => (
            <li key={destination.href}>
              <Link
                href={destination.href}
                className="inline-flex min-h-11 items-center rounded-control px-3 text-panel-white/75 transition-colors duration-(--motion-quick) hover:text-panel-white"
              >
                {destination.label}
              </Link>
            </li>
          ))}
        </ul>
        <MobileMenu destinations={destinations} />
        <a
          href="https://github.com/kcaparas1630/bottega-ui"
          className="ml-3 hidden h-11 items-center rounded-tag border-2 border-panel-white/40 px-3 transition-colors duration-(--motion-quick) hover:border-panel-white sm:inline-flex"
        >
          GitHub
        </a>
      </nav>
    </header>
  );
}
