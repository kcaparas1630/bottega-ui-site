"use client";

import { useEffect, useState } from "react";

type Entry = { id: string; label: string; level: 2 | 3 };

/**
 * A list of the page's sections and states, read from the headings that
 * carry an id, so a long family page can be jumped through. It renders
 * nothing until the page has been read, and nothing if there is little to
 * list.
 */
export function OnThisPage() {
  const [entries, setEntries] = useState<Entry[]>([]);

  useEffect(() => {
    const found = [
      ...document.querySelectorAll<HTMLElement>(
        "#content h2[id], #content [data-state-heading][id]",
      ),
    ].map((heading) => ({
      id: heading.id,
      label: heading.textContent ?? "",
      level: heading.tagName === "H2" ? (2 as const) : (3 as const),
    }));
    // Shown on the next frame, once the page's headings have been read.
    const frame = requestAnimationFrame(() => {
      setEntries(found);
    });
    return () => {
      cancelAnimationFrame(frame);
    };
  }, []);

  if (entries.length < 4) return null;

  return (
    <details className="group rounded-panel border-2 border-sign-ink bg-panel-white">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-4 text-lg font-bold focus-visible:focus-ring [&::-webkit-details-marker]:hidden">
        On this page
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="size-4 transition-[rotate] duration-(--motion-quick) group-open:rotate-180 motion-reduce:transition-none"
        >
          <path
            d="M3 6l5 5 5-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      </summary>
      <ul className="grid border-t-2 border-sign-ink p-2 sm:grid-cols-2">
        {entries.map((entry) => (
          <li key={entry.id}>
            <a
              href={`#${entry.id}`}
              className={`flex min-h-11 items-center rounded-control px-3 hover:bg-stone-ground focus-visible:focus-ring ${entry.level === 2 ? "text-base font-extrabold" : "text-base font-medium text-timetable-grey"}`}
            >
              {entry.label}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
