"use client";

import { Button } from "bottega-ui";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { docsPages } from "./docs/families";

type Section = "site" | "docs";

const sections: readonly { id: Section; label: string }[] = [
  { id: "site", label: "Site" },
  { id: "docs", label: "Docs" },
];

const row =
  "flex min-h-12 items-center rounded-control px-4 text-lg font-bold hover:bg-stone-ground focus-visible:focus-ring aria-[current=page]:bg-stone-ground";

/**
 * The one menu on small screens. It holds two short lists behind two tabs,
 * the site's destinations and the docs pages, and opens on the one the
 * visitor is in, so any page is a tap or two away without a long scroll.
 * Escape, a tap outside or choosing a page closes it.
 */
export function MobileMenu({
  destinations,
}: {
  destinations: readonly { href: string; label: string }[];
}) {
  const pathname = usePathname();
  const inDocs = pathname.startsWith("/docs");
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<Section>("site");
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const closeOutside = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !menu.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, [open]);

  const close = () => {
    setOpen(false);
  };

  return (
    <div ref={menu} className="lg:hidden">
      <Button
        ref={toggle}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="min-h-11 px-4 py-1 text-sm"
        onClick={() => {
          setSection(inDocs ? "docs" : "site");
          setOpen(!open);
        }}
      >
        {open ? "Close" : "Menu"}
      </Button>
      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-3 top-[76px] z-50 grid max-h-[calc(100dvh-88px)] gap-2 overflow-y-auto rounded-panel border-2 border-sign-ink bg-panel-white p-2 text-sign-ink"
        >
          <div
            role="tablist"
            aria-label="Menu sections"
            className="grid grid-cols-2 gap-1 rounded-control bg-stone-ground p-1"
            onKeyDown={(event) => {
              if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
                return;
              }
              const other: Section = section === "site" ? "docs" : "site";
              setSection(other);
              document.getElementById(`menu-tab-${other}`)?.focus();
            }}
          >
            {sections.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                role="tab"
                id={`menu-tab-${id}`}
                aria-selected={section === id}
                aria-controls="menu-panel"
                tabIndex={section === id ? 0 : -1}
                className="min-h-11 rounded-tag border-2 border-transparent text-base font-bold text-timetable-grey focus-visible:focus-ring aria-selected:border-sign-ink aria-selected:bg-panel-white aria-selected:text-sign-ink"
                onClick={() => {
                  setSection(id);
                }}
              >
                {label}
              </button>
            ))}
          </div>

          <div
            role="tabpanel"
            id="menu-panel"
            aria-labelledby={`menu-tab-${section}`}
          >
            {section === "site" ? (
              <ul className="grid">
                {destinations.map((destination) => (
                  <li key={destination.href}>
                    <Link
                      href={destination.href}
                      aria-current={
                        pathname.startsWith(destination.href)
                          ? "page"
                          : undefined
                      }
                      className={row}
                      onClick={close}
                    >
                      {destination.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href="https://github.com/kcaparas1630/bottega-ui"
                    className={row}
                  >
                    GitHub
                  </a>
                </li>
              </ul>
            ) : (
              <ul className="grid">
                {docsPages.map((page) => (
                  <li key={page.href}>
                    <Link
                      href={page.href}
                      aria-current={pathname === page.href ? "page" : undefined}
                      className={row}
                      onClick={close}
                    >
                      {page.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
