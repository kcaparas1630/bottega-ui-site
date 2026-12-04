"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { componentsOf, families, familyHref } from "@/shared/site-map";
import { destinations } from "./nav-links";

type Result = { href: string; label: string; detail?: string };

/** Every page a visitor can search for, with the words that find it. */
const everything: (Result & { words: string })[] = [
  { href: "/", label: "Home", words: "home" },
  ...destinations
    .filter((page) => page.href !== "/docs")
    .map((page) => ({ ...page, words: page.label })),
  { href: "/docs", label: "Getting started", words: "docs install start" },
  ...families.map((family) => ({
    href: familyHref(family.slug),
    label: family.name,
    detail: componentsOf(family),
    words: `${family.name} ${family.components.join(" ")}`,
  })),
  {
    href: "https://github.com/kcaparas1630/bottega-ui",
    label: "GitHub",
    words: "github source code",
  },
  {
    href: "https://www.npmjs.com/package/bottega-ui",
    label: "npm",
    words: "npm package install",
  },
];

/**
 * Search on wide screens: a button in the header, also opened with Ctrl+K or
 * Command+K, that finds any page by name or by the components it covers.
 * The arrow keys move through the results and Enter opens one.
 */
export function SiteSearch() {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listId = useId();

  const wanted = query.trim().toLowerCase();
  // A word matches when it starts with what was typed. Pages whose name
  // matches come first, then those that only cover a component by that name.
  const starts = (text: string) =>
    // Each word, and each part of a joined name: ListRow is also "row".
    [...text.split(/\s+/), ...text.split(/(?=[A-Z])|\s+/)]
      .map((word) => word.toLowerCase())
      .some((word) => word.startsWith(wanted));
  const results = wanted
    ? [
        ...everything.filter((page) => starts(page.label)),
        ...everything.filter(
          (page) => !starts(page.label) && starts(page.words),
        ),
      ]
    : everything;
  const current = Math.min(active, Math.max(0, results.length - 1));

  const open = () => {
    setQuery("");
    setActive(0);
    dialog.current?.showModal();
  };
  const close = () => {
    dialog.current?.close();
  };
  const go = (result: Result | undefined) => {
    if (!result) return;
    close();
    if (result.href.startsWith("http")) window.location.assign(result.href);
    else router.push(result.href);
  };

  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        if (dialog.current?.open) close();
        else open();
      }
    };
    window.addEventListener("keydown", shortcut);
    return () => {
      window.removeEventListener("keydown", shortcut);
    };
  }, []);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+K Meta+K"
        className="ml-3 hidden h-11 min-w-11 items-center justify-center gap-3 rounded-tag border-2 border-panel-white/40 px-2.5 xl:pr-2 xl:pl-3 transition-colors duration-(--motion-quick) hover:border-panel-white focus-visible:focus-ring lg:inline-flex"
        onClick={open}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="size-5 xl:hidden"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.25"
        >
          <circle cx="8.5" cy="8.5" r="5.5" />
          <path d="m13 13 4.5 4.5" />
        </svg>
        <span className="sr-only xl:not-sr-only">Search</span>
        <kbd className="hidden rounded-tag bg-panel-white/15 px-1.5 py-0.5 font-sans text-sm text-panel-white/75 xl:inline">
          Ctrl K
        </kbd>
      </button>
      <dialog
        ref={dialog}
        aria-label="Search the site"
        className="m-auto mt-[12vh] w-[min(36rem,calc(100vw-2rem))] max-w-none overflow-hidden rounded-panel border-2 border-sign-ink bg-panel-white p-0 text-sign-ink backdrop:bg-sign-ink/55"
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <input
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={
            results.length > 0 ? `${listId}-${String(current)}` : undefined
          }
          aria-label="Search the site"
          placeholder="Search pages and components"
          autoFocus
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              const step = event.key === "ArrowDown" ? 1 : -1;
              setActive(
                (current + step + results.length) % Math.max(1, results.length),
              );
            }
            if (event.key === "Enter") go(results[current]);
          }}
          className="min-h-14 w-full border-b-2 border-sign-ink bg-panel-white px-5 text-lg font-bold placeholder:text-timetable-grey focus-visible:outline-none"
        />
        <ul
          id={listId}
          role="listbox"
          aria-label="Results"
          className="grid max-h-[60vh] overflow-y-auto p-2"
        >
          {results.map((result, index) => (
            <li
              key={result.href}
              id={`${listId}-${String(index)}`}
              role="option"
              aria-selected={index === current}
              className="flex min-h-12 cursor-pointer items-baseline justify-between gap-4 rounded-control px-3 py-2 aria-selected:bg-stone-ground"
              onMouseEnter={() => {
                setActive(index);
              }}
              onClick={() => {
                go(result);
              }}
            >
              <span className="text-base font-bold">{result.label}</span>
              {result.detail && result.detail !== result.label && (
                <span className="truncate text-sm text-timetable-grey">
                  {result.detail}
                </span>
              )}
            </li>
          ))}
          {results.length === 0 && (
            <li role="status" className="px-3 py-3 text-base font-bold">
              No page matches “{query.trim()}”.
            </li>
          )}
        </ul>
        <p className="flex gap-4 border-t-2 border-disabled-fill px-5 py-2.5 text-sm font-bold text-timetable-grey">
          <span>
            <kbd className="font-sans text-sign-ink">↑ ↓</kbd> to move
          </span>
          <span>
            <kbd className="font-sans text-sign-ink">Enter</kbd> to open
          </span>
          <span>
            <kbd className="font-sans text-sign-ink">Esc</kbd> to close
          </span>
        </p>
      </dialog>
    </>
  );
}
