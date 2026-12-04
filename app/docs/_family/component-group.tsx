"use client";

import { type ReactNode, useState } from "react";

/**
 * One component's states on a page that documents several. On phones it
 * starts closed, as a row naming the component, so the page shows what it
 * covers before it shows every state; from desktop width the states are
 * always shown and the heading is just a heading.
 */
export function ComponentGroup({
  component,
  children,
}: {
  component: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = `states-${component.toLowerCase()}`;

  return (
    <div className="grid gap-6">
      <h3
        id={id}
        data-component
        className="scroll-mt-6 text-2xl leading-tight font-extrabold"
      >
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-states`}
          className="flex min-h-12 w-full items-center justify-between gap-4 rounded-control border-2 border-sign-ink bg-panel-white px-4 text-left focus-visible:focus-ring lg:pointer-events-none lg:min-h-0 lg:border-0 lg:bg-transparent lg:px-0"
          onClick={() => {
            setOpen(!open);
          }}
        >
          {component}
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className={`size-4 shrink-0 transition-[rotate] duration-(--motion-quick) motion-reduce:transition-none lg:hidden ${open ? "rotate-180" : ""}`}
          >
            <path
              d="M3 6l5 5 5-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        </button>
      </h3>
      <div id={`${id}-states`} className={open ? "block" : "hidden lg:block"}>
        {children}
      </div>
    </div>
  );
}
