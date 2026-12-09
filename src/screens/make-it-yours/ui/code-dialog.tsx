"use client";

import { Button } from "bottega-ui";
import type { RefObject } from "react";
import { useCopy } from "@/shared/clipboard";
import { CodeBlock, Dialog } from "@/shared/ui";

const covers = [
  {
    title: "What tokens change",
    detail:
      "The text, muted text, border, page, panel, primary and error colours, the typeface, the corners, and how fast and how far things move. The CSS is what themeVariables from bottega-ui/tokens gives for these choices, the hover shades and labels it works out included. Every component reads them, so one block of CSS reaches every component in your app, and upgrades keep working.",
  },
  {
    title: "What they leave alone",
    detail:
      "Layout, sizes and spacing, the 2px border width, and round parts such as the switch and radio marks.",
  },
  {
    title: "When to eject instead",
    detail:
      "If a component needs to be built differently, not just coloured differently, take its source into your app and change it there, while the rest keep upgrading. A class passed in className covers smaller changes to one instance.",
  },
] as const;

function CopyCss({ css }: { css: string }) {
  const { state, copy } = useCopy();

  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button
        variant="primary"
        onClick={() => {
          copy(css);
        }}
      >
        {state === "copied" ? "Copied" : "Copy the CSS"}
      </Button>
      <p role="status" className="text-sm font-bold text-timetable-grey">
        {state === "copied" && "Copied the CSS."}
        {state === "blocked" &&
          "Copying is blocked here. Select the CSS and copy it."}
      </p>
    </div>
  );
}

export function CodeDialog({
  element,
  css,
  onClose,
}: {
  element: RefObject<HTMLDialogElement | null>;
  css: string;
  onClose: () => void;
}) {
  return (
    <Dialog
      element={element}
      label="Your CSS"
      className="m-auto max-h-[88dvh] w-[min(44rem,calc(100vw-1.5rem))] max-w-none overflow-hidden rounded-panel border-2 border-sign-ink bg-panel-white p-0 text-sign-ink backdrop:bg-sign-ink/55 open:flex open:flex-col"
    >
      <div className="flex shrink-0 items-center justify-between gap-4 border-b-2 border-sign-ink px-5 py-3">
        <h2 className="text-xl font-extrabold tracking-[-0.02em]">Your CSS</h2>
        <Button className="min-h-11 px-4 py-1 text-sm" onClick={onClose}>
          Close
        </Button>
      </div>
      <div className="grid min-h-0 gap-6 overflow-y-auto p-5">
        <p className="text-base leading-relaxed text-timetable-grey">
          Put it in the CSS file your app already loads, after the
          package&apos;s stylesheet. Only the tokens you changed are in it.
        </p>
        <CodeBlock code={css} label="Your token overrides" />
        <CopyCss css={css} />
        <div className="grid gap-5 border-t-2 border-stone-ground pt-5">
          {covers.map((cover) => (
            <section key={cover.title} className="grid gap-1.5">
              <h3 className="text-base font-extrabold">{cover.title}</h3>
              <p className="text-sm leading-relaxed text-timetable-grey">
                {cover.detail}
              </p>
            </section>
          ))}
        </div>
      </div>
    </Dialog>
  );
}
