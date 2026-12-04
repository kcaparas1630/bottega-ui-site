"use client";

import { usePathname } from "next/navigation";
import { type RefObject, useEffect, useRef, useState } from "react";
import { findPages, type PageGroup } from "@/shared/site-map";
import { Dialog, useDialog } from "@/shared/ui";
import { useSheetDrag } from "../model/use-sheet-drag";
import { useStepsAsideOnScrollDown } from "../model/use-steps-aside-on-scroll-down";
import { BackIcon, MenuIcon, PanelIcon } from "./icons";
import { MenuSection } from "./menu-section";
import "./menu-sheet.css";

const sections: readonly { group: PageGroup; heading: string }[] = [
  { group: "site", heading: "Site" },
  { group: "docs", heading: "Docs" },
  { group: "components", heading: "Components" },
  { group: "elsewhere", heading: "Elsewhere" },
];

function revealCurrentPageWithin(list: HTMLElement) {
  const current = list.querySelector<HTMLElement>("[aria-current=page]");

  if (!current) return;

  const top = current.offsetTop - list.offsetTop;
  const hidden = top + current.offsetHeight > list.clientHeight;

  if (hidden) list.scrollTop = top - list.clientHeight / 2;
}

function useFloatsAbovePage(button: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = button.current;

    if (element && !element.matches(":popover-open")) element.showPopover();
  }, [button]);
}

export function SiteMenu() {
  const pathname = usePathname();
  const dialog = useDialog();
  const list = useRef<HTMLElement>(null);
  const floatingButton = useRef<HTMLButtonElement>(null);
  const [query, setQuery] = useState("");
  const drag = useSheetDrag(dialog.element, dialog.close);

  const pages = findPages(query);

  const openMenu = () => {
    setQuery("");
    dialog.open();

    if (list.current) revealCurrentPageWithin(list.current);
  };

  useFloatsAbovePage(floatingButton);
  useStepsAsideOnScrollDown(floatingButton);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label="Menu"
        aria-haspopup="dialog"
        className="mr-2 -ml-2 hidden size-11 place-items-center rounded-control hover:bg-panel-white/10 focus-visible:focus-ring sm:grid"
        onClick={openMenu}
      >
        <PanelIcon />
      </button>

      <button
        ref={floatingButton}
        type="button"
        aria-label="Menu"
        aria-haspopup="dialog"
        popover="manual"
        className="fixed top-auto right-5 bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-auto m-0 grid size-14 place-items-center overflow-visible rounded-full border-2 border-panel-white bg-sign-ink p-0 text-panel-white shadow-[0_6px_18px_rgb(23_23_21/0.3)] transition-[translate,opacity] duration-(--motion-return) ease-(--ease-settle) focus-visible:translate-y-0 focus-visible:opacity-100 focus-visible:focus-ring motion-reduce:transition-none data-away:pointer-events-none data-away:translate-y-24 data-away:opacity-0 sm:hidden"
        onClick={openMenu}
      >
        <MenuIcon />
      </button>

      <Dialog
        element={dialog.element}
        label="Menu"
        className="menu-sheet fixed inset-x-0 top-auto bottom-0 m-0 h-[calc(100dvh-3.5rem)] max-h-none w-full max-w-none flex-col overflow-hidden rounded-t-[1.25rem] border-2 border-b-0 border-sign-ink bg-panel-white text-sign-ink open:flex sm:top-0 sm:right-auto sm:h-dvh sm:w-[22rem] sm:overflow-visible sm:rounded-none sm:border-0 sm:border-r-2"
      >
        <button
          type="button"
          aria-label="Close menu"
          className="flex h-8 w-full shrink-0 cursor-grab touch-none items-center justify-center focus-visible:focus-ring active:cursor-grabbing sm:hidden"
          {...drag}
          onClick={(event) => {
            const pressedWithAKey = event.detail === 0;

            if (pressedWithAKey) dialog.close();
          }}
        >
          <span className="h-1.5 w-12 rounded-full bg-ahead-grey" />
        </button>

        <button
          type="button"
          aria-label="Close menu"
          className="absolute top-3 -right-[23px] z-10 hidden size-11 place-items-center rounded-full border-2 border-sign-ink bg-panel-white hover:bg-stone-ground focus-visible:focus-ring sm:grid"
          onClick={dialog.close}
        >
          <BackIcon />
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
          ref={list}
          aria-label="All pages"
          className="min-h-0 flex-1 overflow-y-auto overscroll-none border-t-2 border-sign-ink px-2 pb-6"
        >
          {sections.map((section) => (
            <MenuSection
              key={section.group}
              heading={section.heading}
              pages={pages.filter((page) => page.group === section.group)}
              pathname={pathname}
              onChoose={dialog.close}
            />
          ))}

          {pages.length === 0 && (
            <p role="status" className="px-3 pt-6 text-base font-bold">
              No page matches “{query.trim()}”.
            </p>
          )}
        </nav>
      </Dialog>
    </div>
  );
}
