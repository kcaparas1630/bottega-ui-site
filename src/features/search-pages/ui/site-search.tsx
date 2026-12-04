"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { findPages, type Page } from "@/shared/site-map";
import { Dialog, useDialog } from "@/shared/ui";
import { KeyHints } from "./key-hints";
import { SearchButton } from "./search-button";
import { useSearchShortcut } from "./use-search-shortcut";

export function SiteSearch() {
  const router = useRouter();
  const dialog = useDialog();
  const [query, setQuery] = useState("");
  const [highlighted, setHighlighted] = useState(0);
  const resultsId = useId();

  const results = findPages(query);
  const current = Math.min(highlighted, Math.max(0, results.length - 1));
  const optionId = (index: number) => `${resultsId}-${String(index)}`;

  const openSearch = () => {
    setQuery("");
    setHighlighted(0);
    dialog.open();
  };

  const goTo = (page: Page | undefined) => {
    if (!page) return;

    dialog.close();

    if (page.group === "elsewhere") window.location.assign(page.href);
    else router.push(page.href);
  };

  const moveHighlight = (step: number) => {
    const count = Math.max(1, results.length);
    setHighlighted((current + step + count) % count);
  };

  useSearchShortcut(dialog.toggle);

  return (
    <>
      <SearchButton onClick={openSearch} />
      <Dialog
        element={dialog.element}
        label="Search the site"
        className="m-auto mt-[12vh] w-[min(36rem,calc(100vw-2rem))] max-w-none overflow-hidden rounded-panel border-2 border-sign-ink bg-panel-white p-0 text-sign-ink backdrop:bg-sign-ink/55"
      >
        <input
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls={resultsId}
          aria-activedescendant={
            results.length > 0 ? optionId(current) : undefined
          }
          aria-label="Search the site"
          placeholder="Search pages and components"
          autoFocus
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setHighlighted(0);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") moveHighlight(1);
            if (event.key === "ArrowUp") moveHighlight(-1);
            if (event.key === "Enter") goTo(results[current]);
          }}
          className="min-h-14 w-full border-b-2 border-sign-ink bg-panel-white px-5 text-lg font-bold placeholder:text-timetable-grey focus-visible:outline-none"
        />

        <ul
          id={resultsId}
          role="listbox"
          aria-label="Results"
          className="grid max-h-[60vh] overflow-y-auto p-2"
        >
          {results.map((page, index) => (
            <li
              key={`${page.group}-${page.href}`}
              id={optionId(index)}
              role="option"
              aria-selected={index === current}
              className="flex min-h-12 cursor-pointer items-baseline justify-between gap-4 rounded-control px-3 py-2 aria-selected:bg-stone-ground"
              onMouseEnter={() => {
                setHighlighted(index);
              }}
              onClick={() => {
                goTo(page);
              }}
            >
              <span className="text-base font-bold">{page.label}</span>
              {page.detail && (
                <span className="truncate text-sm text-timetable-grey">
                  {page.detail}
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

        <KeyHints />
      </Dialog>
    </>
  );
}
