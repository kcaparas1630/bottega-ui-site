"use client";

import { Field, Select } from "bottega-ui";
import { Specimen } from "@/shared/specimen";

const cities = [
  { value: "madrid", label: "Madrid" },
  { value: "sevilla", label: "Sevilla" },
  { value: "valencia", label: "Valencia" },
  { value: "bilbao", label: "Bilbao", disabled: true },
  { value: "zaragoza", label: "Zaragoza" },
];

export function SelectSpecimenList() {
  return (
    <>
      <Specimen
        name="Showing its placeholder"
        note="Open it with a click, or Tab to it and press the down arrow. The highlighted option takes the stone fill; Bilbao can be reached but not chosen."
      >
        <Field label="City" help="We deliver to these cities">
          <Select placeholder="Choose a city" options={cities} />
        </Field>
      </Specimen>
      <Specimen
        name="Holding a choice"
        note="Open it to see the chosen option carry the done mark."
      >
        <Field label="City" help="We deliver to these cities">
          <Select options={cities} defaultValue="sevilla" />
        </Field>
      </Specimen>
      <Specimen
        name="Invalid"
        note="The same red edge, triangle and message as every field."
      >
        <Field
          label="City"
          help="We deliver to these cities"
          error="Choose the city to deliver to"
        >
          <Select placeholder="Choose a city" options={cities} />
        </Field>
      </Specimen>
      <Specimen
        name="Disabled"
        note="Its text and its arrow turn grey. Tab skips it and it does not open."
      >
        <Field label="City" help="We deliver to these cities" disabled>
          <Select options={cities} defaultValue="madrid" />
        </Field>
      </Specimen>
    </>
  );
}
