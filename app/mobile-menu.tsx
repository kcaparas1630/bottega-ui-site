"use client";

import { Button } from "bottega-ui";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export function MobileMenu({
  destinations,
}: {
  destinations: readonly { href: string; label: string }[];
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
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

  return (
    <div ref={menu} className="lg:hidden">
      <Button
        ref={toggle}
        aria-expanded={open}
        aria-controls="mobile-destinations"
        className="min-h-11 px-4 py-1 text-sm"
        onClick={() => {
          setOpen(!open);
        }}
      >
        {open ? "Close" : "Menu"}
      </Button>
      {open && (
        <ul
          id="mobile-destinations"
          className="absolute inset-x-3 top-[76px] z-50 grid rounded-panel border-2 border-sign-ink bg-panel-white p-2 text-lg font-bold text-sign-ink"
        >
          {destinations.map((destination) => (
            <li key={destination.href}>
              <Link
                href={destination.href}
                aria-current={
                  pathname.startsWith(destination.href) ? "page" : undefined
                }
                className="flex min-h-12 aria-[current=page]:underline aria-[current=page]:decoration-line-yellow aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-[6px] items-center rounded-control px-4 hover:bg-stone-ground"
                onClick={() => {
                  setOpen(false);
                }}
              >
                {destination.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href="https://github.com/kcaparas1630/bottega-ui"
              className="flex min-h-12 items-center rounded-control px-4 hover:bg-stone-ground"
            >
              GitHub
            </a>
          </li>
        </ul>
      )}
    </div>
  );
}
