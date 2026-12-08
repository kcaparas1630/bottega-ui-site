"use client";

import { Button } from "bottega-ui";
import { useId, useState } from "react";
import { parseHex } from "../model/colour";
import type { ColourNote, Suggestion } from "../model/token-overrides";

export function ColourRow({
  label,
  help,
  value,
  onChange,
  onUse,
  note,
}: {
  label: string;
  help: string;
  value: string;
  onChange: (value: string) => void;
  onUse: (suggestion: Suggestion) => void;
  note?: ColourNote | undefined;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const id = useId();
  const typedWrong = draft !== null && parseHex(draft) === null;
  const described = [typedWrong ? `${id}-wrong` : "", note ? `${id}-note` : ""]
    .filter(Boolean)
    .join(" ");

  const type = (typed: string) => {
    setDraft(typed);
    const hex = parseHex(typed);

    if (hex) onChange(hex);
  };

  const pick = (picked: string) => {
    setDraft(null);
    onChange(picked.toLowerCase());
  };

  const settle = () => {
    if (draft !== null && parseHex(draft)) setDraft(null);
  };

  return (
    <div className="grid gap-2 py-3">
      <div className="grid grid-cols-[2.75rem_minmax(0,1fr)_7.5rem] items-center gap-3">
        <input
          type="color"
          aria-label={`Pick the ${label.toLowerCase()}`}
          value={value}
          onChange={(event) => {
            pick(event.target.value);
          }}
          className="size-11 cursor-pointer rounded-control border-2 border-sign-ink bg-panel-white p-0.5 focus-visible:focus-ring"
        />
        <div className="grid min-w-0">
          <label htmlFor={`${id}-hex`} className="text-base font-bold">
            {label}
          </label>
          <p className="text-sm leading-snug text-timetable-grey">{help}</p>
        </div>
        <input
          id={`${id}-hex`}
          value={draft ?? value}
          spellCheck={false}
          autoComplete="off"
          aria-invalid={typedWrong || undefined}
          aria-describedby={described || undefined}
          className="min-h-11 w-full rounded-control border-2 border-sign-ink bg-panel-white px-2.5 font-mono text-sm aria-invalid:border-signal-red focus-visible:focus-ring"
          onChange={(event) => {
            type(event.target.value);
          }}
          onBlur={settle}
        />
      </div>
      {typedWrong && (
        <p id={`${id}-wrong`} className="text-sm font-bold text-signal-red">
          Six hex digits after a #, like #f2b90c
        </p>
      )}
      {note && (
        <div
          className={
            note.under
              ? "grid justify-items-start gap-2 border-l-4 border-signal-red pl-3"
              : "grid justify-items-start gap-2"
          }
        >
          <p
            id={`${id}-note`}
            className={
              note.under
                ? "text-sm leading-snug font-bold text-signal-red"
                : "text-sm leading-snug text-timetable-grey"
            }
          >
            {note.text}
          </p>
          {note.suggestion && (
            <Button
              onClick={() => {
                setDraft(null);
                if (note.suggestion) onUse(note.suggestion);
              }}
            >
              <span
                aria-hidden="true"
                className="size-4 shrink-0 rounded-tag border-2 border-sign-ink"
                style={{ backgroundColor: note.suggestion.colour }}
              />
              {note.suggestion.action}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
