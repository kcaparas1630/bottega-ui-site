"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { families, familyHref } from "@/shared/site-map";

const heading = "px-3 pt-5 pb-1 text-sm font-bold text-timetable-grey";
const row =
  "flex min-h-11 items-center rounded-control px-3 text-lg font-bold hover:bg-stone-ground focus-visible:focus-ring aria-[current=page]:bg-stone-ground";

/**
 * Where else bottega-ui lives, the last section of the menu. Add a social account
 * here once it exists.
 */
const elsewhere = [
  { href: "https://github.com/kcaparas1630/bottega-ui", label: "GitHub" },
  { href: "https://www.npmjs.com/package/bottega-ui", label: "npm" },
];

const openMenuEvent = "bottega:open-menu";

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
 * The header's menu button on tablets and narrow windows: the panel icon
 * before the name, which opens the menu from the left.
 */
export function HeaderMenuButton() {
  return (
    <button
      type="button"
      aria-label="Menu"
      aria-haspopup="dialog"
      className="-ml-2 mr-2 hidden size-11 place-items-center rounded-control hover:bg-panel-white/10 focus-visible:focus-ring sm:grid lg:hidden"
      onClick={() => {
        window.dispatchEvent(new Event(openMenuEvent));
      }}
    >
      <PanelIcon />
    </button>
  );
}

/** Three lines, the usual mark for a menu. */
function MenuIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6">
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="2.5"
      />
    </svg>
  );
}

/** How far the sheet must be dragged down before letting go closes it. */
const dragToClose = 120;
/** A flick faster than this, in pixels per millisecond, closes it too. */
const flickToClose = 0.6;

/**
 * The one menu below desktop width. On phones a round button floats at the
 * bottom right, so the header holds only the name; on wider screens the panel
 * icon before the name opens it. It is a sheet with every page of the
 * site in it, under small headings. A search field narrows the list, and the
 * page the visitor is on is scrolled into view. On phones the sheet rises
 * from the bottom and dragging its handle down closes it; on wider screens it
 * slides in from the left, with a round back arrow on its edge to close it.
 * Escape, a tap outside and choosing a page close it everywhere.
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
  const floating = useRef<HTMLButtonElement>(null);

  // The floating button lives in the top layer, above everything on the page.
  useEffect(() => {
    const button = floating.current;
    if (button && !button.matches(":popover-open")) button.showPopover();
  }, []);

  // It steps aside while the visitor scrolls down to read, and comes back
  // as soon as they scroll up, or reach the top or bottom of the page.
  useEffect(() => {
    const button = floating.current;
    if (!button) return;
    let last = window.scrollY;
    const follow = () => {
      const now = window.scrollY;
      const atEnd =
        now < 80 ||
        window.innerHeight + now >= document.documentElement.scrollHeight - 80;
      if (atEnd || now < last - 4) delete button.dataset.away;
      else if (now > last + 4) button.dataset.away = "";
      last = now;
    };
    window.addEventListener("scroll", follow, { passive: true });
    return () => {
      window.removeEventListener("scroll", follow);
    };
  }, []);
  const drag = useRef<{ y: number; time: number; down: number } | null>(null);

  useEffect(() => {
    const openFromHeader = () => {
      setQuery("");
      setOpen(true);
    };
    window.addEventListener(openMenuEvent, openFromHeader);
    return () => {
      window.removeEventListener(openMenuEvent, openFromHeader);
    };
  }, []);

  useEffect(() => {
    const dialog = sheet.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      // Scroll only the list, never the page behind it.
      const list = dialog.querySelector("nav");
      const current = list?.querySelector<HTMLElement>("[aria-current=page]");
      // Only when the current page would be hidden: otherwise the list
      // opens at its top, so the Site group is in view.
      if (list && current) {
        const below = current.offsetTop - list.offsetTop + current.offsetHeight;
        if (below > list.clientHeight) {
          list.scrollTop =
            current.offsetTop - list.offsetTop - list.clientHeight / 2;
        }
      }
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const close = () => {
    setOpen(false);
  };

  const moveSheet = (down: number | null) => {
    const dialog = sheet.current;
    if (!dialog) return;
    dialog.style.transition = down === null ? "" : "none";
    dialog.style.translate = down === null ? "" : `0 ${down}px`;
  };

  const wanted = query.trim().toLowerCase();
  const matches = (...words: string[]) =>
    words.some((word) => word.toLowerCase().includes(wanted));
  const pages = [{ href: "/", label: "Home" }, ...destinations].filter((page) =>
    matches(page.label),
  );
  const showStart = matches("Getting started", "Docs", "Install");
  const components = families.filter((family) =>
    matches(family.name, family.detail, ...family.components),
  );
  const places = elsewhere.filter((place) => matches(place.label));
  const nothing =
    pages.length === 0 &&
    places.length === 0 &&
    !showStart &&
    components.length === 0;

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label="Menu"
        aria-haspopup="dialog"
        ref={floating}
        popover="manual"
        className="fixed top-auto right-5 bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-auto m-0 grid size-14 overflow-visible p-0 sm:hidden place-items-center rounded-full border-2 border-panel-white bg-sign-ink text-panel-white shadow-[0_6px_18px_rgb(23_23_21/0.3)] transition-[translate,opacity] duration-(--motion-return) ease-(--ease-settle) focus-visible:focus-ring motion-reduce:transition-none data-away:pointer-events-none data-away:translate-y-24 data-away:opacity-0 focus-visible:translate-y-0 focus-visible:opacity-100"
        onClick={() => {
          setQuery("");
          setOpen(true);
        }}
      >
        <MenuIcon />
      </button>
      <dialog
        ref={sheet}
        id="mobile-menu"
        aria-label="Menu"
        className="menu-sheet fixed inset-x-0 top-auto bottom-0 m-0 h-[calc(100dvh-3.5rem)] max-h-none w-full max-w-none flex-col overflow-hidden rounded-t-[1.25rem] border-2 border-b-0 border-sign-ink bg-panel-white text-sign-ink open:flex sm:top-0 sm:right-auto sm:h-dvh sm:w-[22rem] sm:overflow-visible sm:rounded-none sm:border-0 sm:border-r-2"
        onClose={close}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <button
          type="button"
          aria-label="Close menu"
          data-menu-handle
          className="flex h-8 w-full shrink-0 cursor-grab touch-none items-center justify-center focus-visible:focus-ring active:cursor-grabbing sm:hidden"
          onClick={() => {
            if (!drag.current || drag.current.down < 6) close();
          }}
          onPointerDown={(event) => {
            drag.current = { y: event.clientY, time: event.timeStamp, down: 0 };
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            if (!drag.current) return;
            drag.current.down = Math.max(0, event.clientY - drag.current.y);
            moveSheet(drag.current.down);
          }}
          onPointerUp={(event) => {
            const start = drag.current;
            if (!start) return;
            const speed =
              start.down / Math.max(1, event.timeStamp - start.time);
            moveSheet(null);
            if (start.down > dragToClose || speed > flickToClose) close();
            window.setTimeout(() => {
              drag.current = null;
            });
          }}
          onPointerCancel={() => {
            drag.current = null;
            moveSheet(null);
          }}
        >
          <span className="h-1.5 w-12 rounded-full bg-ahead-grey" />
        </button>
        <button
          type="button"
          aria-label="Close menu"
          className="absolute top-3 -right-[23px] z-10 hidden size-11 place-items-center rounded-full border-2 border-sign-ink bg-panel-white hover:bg-stone-ground focus-visible:focus-ring sm:grid"
          onClick={close}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5">
            <path
              d="M15 5l-7 7 7 7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            />
          </svg>
        </button>
        <div className="flex shrink-0 px-3 pb-3 sm:py-3 sm:pr-9">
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
          className="min-h-0 flex-1 overflow-y-auto overscroll-none border-t-2 border-sign-ink px-2 pb-6"
        >
          {pages.length > 0 && (
            <>
              <h2 className={heading}>Site</h2>
              <ul>
                {pages.map((page) => (
                  <li key={page.href}>
                    <Link
                      href={page.href}
                      aria-current={
                        // Docs is marked by its own pages in the lists below.
                        (
                          page.href === "/" || page.href === "/docs"
                            ? pathname === page.href
                            : pathname.startsWith(page.href)
                        )
                          ? "page"
                          : undefined
                      }
                      className={row}
                      onClick={close}
                    >
                      {page.label}
                    </Link>
                  </li>
                ))}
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

          {places.length > 0 && (
            <>
              <h2 className={heading}>Elsewhere</h2>
              <ul>
                {places.map((place) => (
                  <li key={place.href}>
                    <a href={place.href} className={`${row} gap-2`}>
                      {place.label}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        className="size-3.5"
                      >
                        <path
                          d="M5 3h8v8M13 3 3 13"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                      </svg>
                    </a>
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
