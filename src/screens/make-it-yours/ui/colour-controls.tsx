"use client";

import type { ReactNode } from "react";
import type { ContrastVerdict } from "../model/colour";
import type { ColourField, Settings } from "../model/settings";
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
      ? `Labels on it: ${label.ratio}.`
      : `Labels on it are ${label.ratio}, under the 4.5:1 text needs. The package picks the more readable of the text and panel colours, and neither is enough: pick a lighter or darker colour.`,
  };
}

type OnBoth = { panel: ContrastVerdict; page: ContrastVerdict };

function bothNote(check: OnBoth, what: string): ColourNote | undefined {
  const [on, verdict] = check.panel.passes
    ? (["page", check.page] as const)
    : (["panel", check.panel] as const);

  if (verdict.passes) return undefined;

  return {
    under: true,
    text: `${what} on the ${on} is ${verdict.ratio}, under the ${verdict.minimum} it needs.`,
  };
}

const rows: readonly {
  group: string;
  fields: readonly {
    field: ColourField;
    label: string;
    help: string;
  }[];
}[] = [
  {
    group: "Fills",
    fields: [
      {
        field: "colours.primary",
        label: "Primary",
        help: "colours.primary: the one forward action, and progress",
      },
      {
        field: "colours.error",
        label: "Error",
        help: "colours.error: errors and destructive actions",
      },
    ],
  },
  {
    group: "Text",
    fields: [
      {
        field: "text.colour",
        label: "Text",
        help: "text.colour: words and marks",
      },
      {
        field: "text.mutedColour",
        label: "Muted text",
        help: "text.mutedColour: help and quieter words",
      },
    ],
  },
  {
    group: "Border",
    fields: [
      {
        field: "border.colour",
        label: "Border",
        help: "border.colour: borders, rules, checked fills, focus",
      },
    ],
  },
  {
    group: "Backgrounds",
    fields: [
      {
        field: "background.panel",
        label: "Panel",
        help: "background.panel: the fill inside every control",
      },
      {
        field: "background.page",
        label: "Page",
        help: "background.page: the page behind, and hover fills",
      },
    ],
  },
];

export function ColourControls({
  settings,
  onChange,
}: {
  settings: Settings;
  onChange: (field: ColourField, value: string) => void;
}) {
  const checks = contrastChecks(settings);
  const notes: Partial<Record<ColourField, ColourNote | undefined>> = {
    "colours.primary": labelNote(checks.labelOnPrimary),
    "colours.error":
      bothNote(checks.error, "An error message") ??
      labelNote(checks.labelOnError),
    "text.colour": bothNote(checks.text, "Text"),
    "text.mutedColour": bothNote(checks.mutedText, "Muted text"),
    "border.colour": bothNote(checks.border, "A border"),
  };

  return (
    <>
      {rows.map(({ group, fields }) => (
        <Group key={group} title={group}>
          {fields.map(({ field, label, help }) => (
            <ColourRow
              key={field}
              label={label}
              help={help}
              value={settings.colours[field]}
              onChange={(value) => {
                onChange(field, value);
              }}
              note={notes[field]}
            />
          ))}
        </Group>
      ))}
    </>
  );
}
