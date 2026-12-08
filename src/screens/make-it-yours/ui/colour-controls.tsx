"use client";

import type { ReactNode } from "react";
import type { ContrastVerdict } from "../model/colour";
import type { Colours, ColourToken } from "../model/settings";
import { contrastChecks } from "../model/token-overrides";
import { type ColourNote, ColourRow } from "./colour-row";

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid">
      <h2 className="pt-5 pb-1 text-sm font-bold text-timetable-grey">
        {title}
      </h2>
      <div className="grid divide-y-2 divide-stone-ground">{children}</div>
    </section>
  );
}

function labelNote(label: ContrastVerdict): ColourNote {
  return {
    under: !label.passes,
    text: label.passes
      ? `Ink labels on it: ${label.ratio}.`
      : `Ink labels on it are ${label.ratio}, under the 4.5:1 text needs. Pick a lighter or darker colour, or change the ink.`,
  };
}

function inkNote(verdict: ContrastVerdict, on: string): ColourNote | undefined {
  if (verdict.passes) return undefined;

  return {
    under: true,
    text: `Ink on the ${on} is ${verdict.ratio}, under the 4.5:1 text needs.`,
  };
}

export function ColourControls({
  colours,
  onChange,
}: {
  colours: Colours;
  onChange: (token: ColourToken, value: string) => void;
}) {
  const checks = contrastChecks(colours);

  return (
    <>
      <Group title="Forward">
        <ColourRow
          label="Forward colour"
          help="The one forward action, and progress"
          value={colours["--color-line-yellow"]}
          onChange={(value) => {
            onChange("--color-line-yellow", value);
          }}
          note={labelNote(checks.labelOnForward)}
        />
      </Group>
      <Group title="Ink">
        <ColourRow
          label="Ink"
          help="Text, borders, checked fills, focus"
          value={colours["--color-sign-ink"]}
          onChange={(value) => {
            onChange("--color-sign-ink", value);
          }}
          note={inkNote(checks.inkOnSurface, "surface")}
        />
      </Group>
      <Group title="Surfaces">
        <ColourRow
          label="Surface"
          help="The fill inside every control"
          value={colours["--color-panel-white"]}
          onChange={(value) => {
            onChange("--color-panel-white", value);
          }}
        />
        <ColourRow
          label="Ground"
          help="The page behind, and hover fills"
          value={colours["--color-stone-ground"]}
          onChange={(value) => {
            onChange("--color-stone-ground", value);
          }}
          note={inkNote(checks.inkOnGround, "ground")}
        />
      </Group>
    </>
  );
}
