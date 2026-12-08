"use client";

import type { ReactNode } from "react";
import type { ColourField, Settings } from "../model/settings";
import type { ColourNote } from "../model/token-overrides";
import { ColourRow } from "./colour-row";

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
  notes,
  onChange,
}: {
  settings: Settings;
  notes: Readonly<Partial<Record<string, ColourNote>>>;
  onChange: (field: ColourField, value: string) => void;
}) {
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
