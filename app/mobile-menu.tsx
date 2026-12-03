"use client";

import { Button } from "bottega-ui";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { componentsOf, families, familyHref } from "./docs/families";
import { FamilyGlyph } from "./family-glyph";

const heading = "px-3 pt-5 pb-1 text-sm font-bold text-timetable-grey";
const row =
  "flex min-h-11 items-center rounded-control px-3 text-lg font-bold hover:bg-stone-ground focus-visible:focus-ring aria-[current=page]:bg-stone-ground";

/** How far the sheet must be dragged down before letting go closes it. */
const dragToClose = 110;

/**
 * The one menu on small screens: a sheet that rises from the bottom edge with
 * every page of the site in it. Site pages come first as plain rows, then the
 * components, each with a small drawing and a line about it. A search field
 * narrows the list, and the page the visitor is on is scrolled into view.
 * Escape, a tap outside, dragging the handle down or choosing a page closes it.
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
  const dragStart = useRef<number | null>(null);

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
    pages.length === 0 &&
    !showGitHub &&
    !showStart &&
    components.length === 0;

  return (
    <div className="lg:hidden">
      <Button
        aria-haspopup="dialog"
        className="min-h-11 px-4 py-1 text-sm"
        onClick={() => {
          setQuery("");
          setOpen(true);
        }}
      >
        Menu
      </Button>
      <dialog
        ref={sheet}
        id="mobile-menu"
        aria-label="Menu"
        className="menu-sheet fixed inset-x-0 top-auto bottom-0 m-0 h-[calc(100dvh-3.5rem)] max-h-none w-full max-w-none flex-col overflow-hidden rounded-t-[1.25rem] border-2 border-b-0 border-sign-ink bg-panel-white text-sign-ink open:flex"
        onClose={close}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div
          className="flex shrink-0 touch-none justify-center pt-2.5 pb-2"
          onPointerDown={(event) => {
            dragStart.current = event.clientY;
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            if (dragStart.current === null || !sheet.current) return;
            const down = Math.max(0, event.clientY - dragStart.current);
            sheet.current.style.transition = "none";
            sheet.current.style.translate = `0 ${down}px`;
          }}
          onPointerUp={(event) => {
            if (dragStart.current === null || !sheet.current) return;
            const down = event.clientY - dragStart.current;
            dragStart.current = null;
            sheet.current.style.transition = "";
            sheet.current.style.translate = "";
            if (down > dragToClose) close();
          }}
          onPointerCancel={() => {
            dragStart.current = null;
            if (!sheet.current) return;
            sheet.current.style.transition = "";
            sheet.current.style.translate = "";
          }}
        >
          <span className="h-1.5 w-14 rounded-full bg-ahead-grey" />
        </div>

        <div className="flex shrink-0 items-center gap-2 px-3 pb-3">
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
          <Button
            autoFocus
            className="min-h-11 px-4 py-1 text-sm"
            onClick={close}
          >
            Close
          </Button>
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
                      className="flex items-center gap-3 rounded-control p-3 hover:bg-stone-ground focus-visible:focus-ring aria-[current=page]:bg-stone-ground aria-[current=page]:[&_svg]:bg-panel-white"
                      onClick={close}
                    >
                      <FamilyGlyph slug={family.slug} />
                      <span className="grid min-w-0">
                        <span className="text-lg leading-tight font-bold">
                          {family.name}
                        </span>
                        <span className="text-sm font-normal text-timetable-grey">
                          {family.components.length > 1
                            ? componentsOf(family)
                            : family.detail}
                        </span>
                      </span>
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
