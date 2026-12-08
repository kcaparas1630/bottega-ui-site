"use client";

import { Radio, RadioGroup } from "bottega-ui";
import {
  type Motion,
  motionOf,
  motions,
  type Radius,
  radii,
  radiusOf,
} from "../model/settings";

export function CornerAndMotionControls({
  radius,
  motion,
  onRadiusChange,
  onMotionChange,
}: {
  radius: Radius;
  motion: Motion;
  onRadiusChange: (radius: Radius) => void;
  onMotionChange: (motion: Motion) => void;
}) {
  return (
    <div className="grid gap-8 pt-5">
      <RadioGroup
        legend="Corners"
        help="border.radius: buttons, inputs and checkboxes, with panels and tags in step. Round parts stay round."
        value={String(radius)}
        onValueChange={(value) => {
          const chosen = radiusOf(value);

          if (chosen) onRadiusChange(chosen.value);
        }}
      >
        {radii.map((each) => (
          <Radio
            key={each.value}
            value={String(each.value)}
            label={each.label}
          />
        ))}
      </RadioGroup>
      <RadioGroup
        legend="Motion"
        help="motion: how far and how fast the components move. If your system asks for less motion, they keep still whichever you pick."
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
