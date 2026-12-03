"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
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

function ContentsIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="size-5">
      <path
        d="M3 5h14M3 10h14M3 15h9"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-panel-white/50"
    >
      <path
        d="M8 5l5 5-5 5"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="ml-auto size-5 shrink-0 text-panel-white/70"
    >
      <path
        d="M5 8l5 5 5-5"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="size-5">
      <path
        d="M5 5l10 10M15 5 5 15"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * The docs sidebar. From lg it sits beside the page and stays in view. On
 * smaller screens a slim ink bar under the header, which stays at the top of
 * the screen, names the current page and opens the same list in a drawer
 * from the left: a modal dialog, so focus stays in it,
 * and Escape, the close button, a tap outside or choosing a page closes it.
 */
export function DocsNavigation() {
  const pathname = usePathname();
  const drawer = useRef<HTMLDialogElement>(null);
  const current = docsPages.find((page) => page.href === pathname);

  useEffect(() => {
    drawer.current?.close();
  }, [pathname]);

  return (
    <>
      <nav
        aria-label="Docs"
        className="hidden lg:sticky lg:top-8 lg:block lg:self-start"
      >
        <PageList pathname={pathname} />
      </nav>

      {/* On phones a slim ink bar joins the header and stays at the top of
          the screen while reading: it names the current page and opens the
          contents. */}
      <div className="sticky top-0 z-30 -mx-6 -mt-10 bg-sign-ink text-panel-white md:-mx-14 lg:hidden">
        <button
          type="button"
          aria-haspopup="dialog"
          className="flex min-h-12 w-full items-center gap-3 border-t border-panel-white/15 px-6 text-left text-base font-bold transition-colors duration-(--motion-quick) hover:bg-panel-white/10 focus-visible:focus-ring motion-reduce:transition-none md:px-14"
          onClick={() => {
            drawer.current?.showModal();
          }}
        >
          <ContentsIcon />
          <span className="sr-only">Open the contents. </span>
          <span className="text-panel-white/70">Docs</span> <ChevronIcon />{" "}
          <span className="truncate">{current?.name ?? "Contents"}</span>
          <ChevronDownIcon />
        </button>
      </div>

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
              aria-label="Close the contents"
              className="inline-flex size-11 items-center justify-center rounded-control transition-colors duration-(--motion-quick) hover:bg-stone-ground focus-visible:focus-ring motion-reduce:transition-none"
              onClick={() => {
                drawer.current?.close();
              }}
            >
              <CloseIcon />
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
