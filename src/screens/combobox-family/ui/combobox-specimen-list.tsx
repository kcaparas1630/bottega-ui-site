"use client";

import { Combobox, Field } from "bottega-ui";
import { Specimen } from "@/shared/specimen";

const countries = [
  { value: "es", label: "Spain" },
  { value: "pl", label: "Poland" },
  { value: "pt", label: "Portugal" },
  { value: "sg", label: "Singapore" },
  { value: "ie", label: "Ireland" },
  { value: "cw", label: "Curaçao" },
  { value: "ci", label: "Côte d’Ivoire" },
  { value: "bv", label: "Bouvet Island (Norway)" },
];

function CountryField({
  error,
  disabled,
  required,
  chosen,
}: {
  error?: string;
  disabled?: boolean;
  required?: boolean;
  chosen?: string;
}) {
  return (
    <Field
      label="Country"
      help="Where we ship your order"
      error={error}
      disabled={disabled}
    >
      <Combobox
        placeholder="Search countries"
        options={countries}
        defaultValue={chosen}
        required={required}
        noMatches='No country matches "{query}"'
      />
    </Field>
  );
}

export function ComboboxSpecimenList() {
  return (
    <>
      <Specimen
        name="Showing its placeholder"
        note="The Select's field with a text input in it: the placeholder in Timetable Grey, then the down arrow. Press the down arrow to open every row, the first highlighted on Stone Ground."
      >
        <CountryField />
      </Specimen>
      <Specimen
        name="Filtering as you type"
        note="Type po. The list keeps Poland, Portugal and Singapore, with the typed letters at weight 800 in each, and the first match highlighted. Capitals and accents are ignored, so curac finds Curaçao."
      >
        <CountryField />
      </Specimen>
      <Specimen
        name="Finding no match"
        note="Type pox. The list holds one grey line saying nothing matches, with the typed text in it."
      >
        <CountryField />
      </Specimen>
      <Specimen
        name="Holding a choice"
        note="The chosen country fills the input, and a square ✕ before the arrow clears it. Open the list with the arrow to see every row, Portugal carrying the done mark."
      >
        <CountryField chosen="pt" />
      </Specimen>
      <Specimen
        name="Invalid"
        note="The same red edge, triangle and message as every field."
      >
        <CountryField error="Choose a country to ship to" />
      </Specimen>
      <Specimen
        name="Disabled"
        note="Its text and its arrow turn grey and the ✕ goes. Tab skips it and it cannot be typed in."
      >
        <CountryField disabled chosen="pt" />
      </Specimen>
      <Specimen
        name="Required"
        note="It looks like any other combobox. The input is marked required, and a form will not send it empty."
      >
        <CountryField required />
      </Specimen>
    </>
  );
}
