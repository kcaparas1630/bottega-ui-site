"use client";

import { type ReactNode, useRef } from "react";
import { usePageOutline } from "../model/use-page-outline";
import { OutlineLinks } from "./outline-links";

const enoughToList = 2;

function ChevronDown() {
  return (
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
  );
}

export function PageWithOutline({
  header,
  children,
}: {
  header: ReactNode;
  children: ReactNode;
}) {
  const page = useRef<HTMLDivElement>(null);
  const { outline, current } = usePageOutline(page);
  const listed = outline.length >= enoughToList;

  return (
    <div
      ref={page}
      className="2xl:grid 2xl:grid-cols-[minmax(0,52rem)_13rem] 2xl:items-start 2xl:gap-10"
    >
      <div className="grid max-w-[52rem] grid-cols-[minmax(0,1fr)] gap-16">
        <header className="grid gap-6">
          {header}
          <div className="2xl:hidden">
            {listed && (
              <details className="group rounded-panel border-2 border-sign-ink bg-panel-white">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-4 text-lg font-bold focus-visible:focus-ring [&::-webkit-details-marker]:hidden">
                  On this page
                  <ChevronDown />
                </summary>
                <ul className="grid border-t-2 border-sign-ink p-2">
                  <OutlineLinks outline={outline} current={current} />
                </ul>
              </details>
            )}
          </div>
        </header>

        {children}
      </div>

      <aside className="sticky top-8 hidden max-h-[calc(100svh-4rem)] overflow-y-auto 2xl:block">
        {listed && (
          <nav aria-label="On this page" className="grid gap-2">
            <p className="px-3 text-sm font-bold text-timetable-grey">
              On this page
            </p>
            <ul className="grid">
              <OutlineLinks outline={outline} current={current} />
            </ul>
          </nav>
        )}
      </aside>
    </div>
  );
}
