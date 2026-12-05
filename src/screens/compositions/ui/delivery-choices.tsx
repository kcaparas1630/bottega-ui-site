"use client";

import { Checkbox, CheckboxGroup, Radio, RadioGroup } from "bottega-ui";
import { type Speed, speedOf, speeds } from "../model/checkout-order";

export function DeliveryChoices({
  speed,
  gifts,
  onSpeedChange,
  onGiftsChange,
}: {
  speed: Speed;
  gifts: string[];
  onSpeedChange: (speed: Speed) => void;
  onGiftsChange: (gifts: string[]) => void;
}) {
  return (
    <>
      <RadioGroup
        legend="Delivery speed"
        value={speed}
        onValueChange={(value) => {
          const chosen = speedOf(value);

          if (chosen) onSpeedChange(chosen.value);
        }}
      >
        {speeds.map((option) => (
          <Radio
            key={option.value}
            value={option.value}
            label={option.label}
            help={option.help}
          />
        ))}
      </RadioGroup>

      <CheckboxGroup
        legend="Gift options"
        help="Both are optional"
        value={gifts}
        onValueChange={onGiftsChange}
      >
        <Checkbox
          value="wrap"
          label="Gift wrap, £2.50"
          help="Brown paper and string, no plastic"
        />
        <Checkbox
          value="receipt"
          label="Leave the prices off the packing slip"
        />
      </CheckboxGroup>
    </>
  );
}
