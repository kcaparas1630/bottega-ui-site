"use client";

import { Button } from "bottega-ui";
import Link from "next/link";
import { useState } from "react";

export function MobileMenu({
  destinations,
}: {
  destinations: readonly { href: string; label: string }[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <Button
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
                className="flex min-h-12 items-center rounded-control px-4 hover:bg-stone-ground"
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
