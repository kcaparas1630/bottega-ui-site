"use client";

import { Radio, RadioGroup } from "bottega-ui";
import {
  type Corner,
  cornerOf,
  corners,
  type Motion,
  motionOf,
  motions,
} from "../model/settings";

export function CornerAndMotionControls({
  corner,
  motion,
  onCornerChange,
  onMotionChange,
}: {
  corner: Corner;
  motion: Motion;
  onCornerChange: (corner: Corner) => void;
  onMotionChange: (motion: Motion) => void;
}) {
  return (
    <div className="grid gap-8 pt-5">
      <RadioGroup
        legend="Corners"
        help="Buttons, inputs, checkboxes. Round parts stay round."
        value={corner}
        onValueChange={(value) => {
          const chosen = cornerOf(value);

          if (chosen) onCornerChange(chosen.value);
        }}
      >
        {corners.map((each) => (
          <Radio key={each.value} value={each.value} label={each.label} />
        ))}
      </RadioGroup>
      <RadioGroup
        legend="Motion"
        help="If your system asks for reduced motion, the components already keep still."
        value={motion}
        onValueChange={(value) => {
          const chosen = motionOf(value);

          if (chosen) onMotionChange(chosen.value);
        }}
      >
        {motions.map((each) => (
          <Radio
            key={each.value}
            value={each.value}
            label={each.label}
            help={each.help}
          />
        ))}
      </RadioGroup>
    </div>
  );
}
