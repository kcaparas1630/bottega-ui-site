"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { docsPages } from "./families";

const [gettingStarted, ...familyPages] = docsPages;

function PageLink({
  href,
  name,
  current,
}: {
  href: string;
  name: string;
  current: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={`flex min-h-11 items-center rounded-control px-3 text-base font-bold transition-colors duration-(--motion-quick) hover:bg-stone-ground hover:text-sign-ink focus-visible:focus-ring motion-reduce:transition-none lg:hover:bg-panel-white ${current ? "bg-stone-ground text-sign-ink lg:bg-panel-white" : "text-timetable-grey"}`}
    >
      {name}
    </Link>
  );
}

/** The docs pages in two groups, with the one being read marked. */
function PageList({ pathname }: { pathname: string }) {
  return (
    <div className="grid gap-6">
      {gettingStarted && (
        <PageLink
          {...gettingStarted}
          current={pathname === gettingStarted.href}
        />
      )}
      <div className="grid gap-2">
        <h2 className="px-3 text-sm font-extrabold text-sign-ink">
          Components
        </h2>
        <ul className="grid gap-0.5">
          {familyPages.map((page) => (
            <li key={page.href}>
              <PageLink {...page} current={pathname === page.href} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** The usual mark for showing and hiding a sidebar: a panel with its side column. */
function SidebarIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="size-5">
      <rect
        x="2.5"
        y="3.5"
        width="15"
        height="13"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M7.5 3.5v13" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

const toggle =
  "inline-flex size-12 items-center justify-center rounded-control border-2 border-sign-ink bg-panel-white text-sign-ink transition-colors duration-(--motion-quick) hover:bg-stone-ground focus-visible:focus-ring motion-reduce:transition-none";

/**
 * The docs sidebar, shown and hidden with one icon button.
 *
 * From lg it sits beside the page and stays in view; the button at its top
 * collapses it so the page takes the full width, and expands it again. On
 * smaller screens the button floats at the bottom left of every docs page and
 * opens the same list in a drawer from the left: a modal dialog, so focus
 * stays in it, and the button in it, Escape, a tap outside or choosing a page
 * closes it.
 */
export function DocsNavigation() {
  const pathname = usePathname();
  const drawer = useRef<HTMLDialogElement>(null);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    drawer.current?.close();
  }, [pathname]);

  return (
    <>
      <nav
        aria-label="Docs"
        data-collapsed={collapsed}
        className="hidden lg:sticky lg:top-8 lg:grid lg:gap-6 lg:self-start"
      >
        <button
          type="button"
          aria-expanded={!collapsed}
          aria-controls="docs-pages"
          aria-label={collapsed ? "Show the contents" : "Hide the contents"}
          className={toggle}
          onClick={() => {
            setCollapsed(!collapsed);
          }}
        >
          <SidebarIcon />
        </button>
        <div id="docs-pages" hidden={collapsed}>
          <PageList pathname={pathname} />
        </div>
      </nav>

      <button
        type="button"
        aria-haspopup="dialog"
        aria-label="Show the contents"
        className={`${toggle} fixed bottom-4 left-4 z-30 lg:hidden`}
        onClick={() => {
          drawer.current?.showModal();
        }}
      >
        <SidebarIcon />
      </button>

      <dialog
        ref={drawer}
        aria-label="Docs contents"
        className="docs-drawer lg:hidden"
        onClick={(event) => {
          if (event.target === event.currentTarget) drawer.current?.close();
        }}
      >
        <div className="grid h-full content-start gap-6 overflow-y-auto p-4">
          <div className="flex items-center justify-between pl-3">
            <p className="text-lg font-extrabold">Contents</p>
            <button
              type="button"
              aria-label="Hide the contents"
              className={toggle}
              onClick={() => {
                drawer.current?.close();
              }}
            >
              <SidebarIcon />
            </button>
          </div>
          <nav aria-label="Docs">
            <PageList pathname={pathname} />
          </nav>
        </div>
      </dialog>
    </>
  );
}
