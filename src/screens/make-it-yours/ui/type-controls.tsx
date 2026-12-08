"use client";

import { Radio, RadioGroup } from "bottega-ui";
import { type Typeface, typefaceOf, typefaces } from "../model/settings";

export function TypeControls({
  typeface,
  onChange,
}: {
  typeface: Typeface;
  onChange: (typeface: Typeface) => void;
}) {
  return (
    <div className="pt-5">
      <RadioGroup
        legend="Typeface"
        help="text.fontFamily: every component reads one family"
        value={typeface}
        onValueChange={(value) => {
          const chosen = typefaceOf(value);

          if (chosen) onChange(chosen.value);
        }}
      >
        {typefaces.map((face) => (
          <Radio key={face.value} value={face.value} label={face.label} />
        ))}
      </RadioGroup>
    </div>
  );
}
