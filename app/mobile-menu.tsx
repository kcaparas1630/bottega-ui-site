"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { families, familyHref } from "./docs/families";

const heading = "px-3 pt-5 pb-1 text-sm font-bold text-timetable-grey";
const row =
  "flex min-h-11 items-center rounded-control px-3 text-lg font-bold hover:bg-stone-ground focus-visible:focus-ring aria-[current=page]:bg-stone-ground";

/** The panel icon: a frame with its left column marked off. */
function PanelIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6">
      <rect
        x="3"
        y="4"
        width="18"
        height="16"
        rx="2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M9 4v16" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

/**
 * The one menu on small screens: an icon before the name opens a panel from
 * the left edge with every page of the site in it, under small headings. A
 * search field narrows the list, and the page the visitor is on is scrolled
 * into view. The panel's top row repeats the header, so the icon that opened
 * it sits in the same place to close it. Escape, a tap outside and choosing a
 * page close it too.
 */
export function MobileMenu({
  destinations,
}: {
  destinations: readonly { href: string; label: string }[];
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const sheet = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = sheet.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      dialog
        .querySelector("[aria-current=page]")
        ?.scrollIntoView({ block: "center" });
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const close = () => {
    setOpen(false);
  };

  const wanted = query.trim().toLowerCase();
  const matches = (...words: string[]) =>
    words.some((word) => word.toLowerCase().includes(wanted));
  const pages = [
    ...destinations.filter((destination) => destination.href !== "/docs"),
  ].filter((page) => matches(page.label));
  const showGitHub = matches("GitHub");
  const showStart = matches("Getting started", "Docs", "Install");
  const components = families.filter((family) =>
    matches(family.name, family.detail, ...family.components),
  );
  const nothing =
    pages.length === 0 && !showGitHub && !showStart && components.length === 0;

  return (
    <div className="-ml-2 mr-2 lg:hidden">
      <button
        type="button"
        aria-label="Menu"
        aria-haspopup="dialog"
        className="grid size-11 place-items-center rounded-control hover:bg-panel-white/10 focus-visible:focus-ring"
        onClick={() => {
          setQuery("");
          setOpen(true);
        }}
      >
        <PanelIcon />
      </button>
      <dialog
        ref={sheet}
        id="mobile-menu"
        aria-label="Menu"
        className="menu-sheet fixed inset-y-0 right-auto left-0 m-0 h-dvh max-h-none w-[min(22rem,85vw)] max-w-none flex-col overflow-hidden border-0 border-r-2 border-sign-ink bg-panel-white text-sign-ink open:flex"
        onClose={close}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="flex h-[72px] shrink-0 items-center bg-sign-ink px-6 text-panel-white md:px-14">
          <button
            type="button"
            aria-label="Close menu"
            autoFocus
            className="-ml-2 mr-2 grid size-11 place-items-center rounded-control hover:bg-panel-white/10 focus-visible:focus-ring"
            onClick={close}
          >
            <PanelIcon />
          </button>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center text-xl font-extrabold tracking-[-0.02em]"
            onClick={close}
          >
            bottega-ui
          </Link>
        </div>
        <div className="flex shrink-0 p-3">
          <input
            type="search"
            aria-label="Search the menu"
            placeholder="Search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
            }}
            className="min-h-11 min-w-0 flex-1 rounded-control border-2 border-sign-ink bg-panel-white px-3 text-base font-bold placeholder:text-timetable-grey focus-visible:focus-ring"
          />
        </div>

        <nav
          aria-label="All pages"
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain border-t-2 border-sign-ink px-2 pb-6"
        >
          {(pages.length > 0 || showGitHub) && (
            <>
              <h2 className={heading}>Site</h2>
              <ul>
                {pages.map((page) => (
                  <li key={page.href}>
                    <Link
                      href={page.href}
                      aria-current={
                        pathname.startsWith(page.href) ? "page" : undefined
                      }
                      className={row}
                      onClick={close}
                    >
                      {page.label}
                    </Link>
                  </li>
                ))}
                {showGitHub && (
                  <li>
                    <a
                      href="https://github.com/kcaparas1630/bottega-ui"
                      className={row}
                    >
                      GitHub
                    </a>
                  </li>
                )}
              </ul>
            </>
          )}

          {showStart && (
            <>
              <h2 className={heading}>Docs</h2>
              <ul>
                <li>
                  <Link
                    href="/docs"
                    aria-current={pathname === "/docs" ? "page" : undefined}
                    className={row}
                    onClick={close}
                  >
                    Getting started
                  </Link>
                </li>
              </ul>
            </>
          )}

          {components.length > 0 && (
            <>
              <h2 className={heading}>Components</h2>
              <ul>
                {components.map((family) => (
                  <li key={family.slug}>
                    <Link
                      href={familyHref(family.slug)}
                      aria-current={
                        pathname === familyHref(family.slug)
                          ? "page"
                          : undefined
                      }
                      className={row}
                      onClick={close}
                    >
                      {family.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}

          {nothing && (
            <p role="status" className="px-3 pt-6 text-base font-bold">
              No page matches “{query.trim()}”.
            </p>
          )}
        </nav>
      </dialog>
    </div>
  );
}
