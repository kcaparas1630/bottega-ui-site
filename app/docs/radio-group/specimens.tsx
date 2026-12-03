"use client";

import { Radio, RadioGroup } from "bottega-ui";
import { Specimen, Specimens } from "../_family/doc-parts";

function DeliverySpeed({
  chosen,
  error,
  disabled,
}: {
  chosen?: string;
  error?: string;
  disabled?: boolean;
}) {
  return (
    <RadioGroup
      legend="Delivery speed"
      help="Prices include VAT"
      defaultValue={chosen}
      error={error}
      disabled={disabled}
    >
      <Radio value="standard" label="Standard" help="3 to 5 working days" />
      <Radio value="express" label="Express" help="Next working day" />
      <Radio value="collect" label="Collect from the shop" disabled />
    </RadioGroup>
  );
}

export function RadioGroupStates() {
  return (
    <Specimens>
      <Specimen
        name="Nothing chosen"
        note="Each option is a circle with a 2px ink edge. Collect from the shop is disabled on its own: the arrow keys pass over it."
      >
        <DeliverySpeed />
      </Specimen>
      <Specimen
        name="One chosen"
        note="The chosen option takes the double ring: an ink dot inside the ink ring, with a white gap. Choose another to see the dot settle in."
      >
        <DeliverySpeed chosen="express" />
      </Specimen>
      <Specimen
        name="Invalid"
        note="The group is described by its error, shown with a warning triangle, and each enabled ring takes the red edge."
      >
        <DeliverySpeed error="Choose a delivery speed" />
      </Specimen>
      <Specimen
        name="Invalid and chosen"
        note="A choice does not clear the error; your validation does."
      >
        <DeliverySpeed
          chosen="express"
          error="Express is not available to this postcode"
        />
      </Specimen>
      <Specimen
        name="Disabled"
        note="Disabling the group greys every option and keeps the choice. Tab skips it."
      >
        <DeliverySpeed chosen="express" disabled />
      </Specimen>
    </Specimens>
  );
}
