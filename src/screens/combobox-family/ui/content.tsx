import { Code } from "@/shared/rich-text";
import {
  type FamilyContent,
  goesInsideAField,
} from "@/widgets/documentation-page";
import { ComboboxStates } from "./combobox-specimens";

const usage = `"use client";

import { Combobox, Field } from "bottega-ui";

const countries = [
  { value: "es", label: "Spain" },
  { value: "pl", label: "Poland" },
  { value: "pt", label: "Portugal" },
  { value: "cw", label: "Curaçao" },
];

export function CountryField() {
  return (
    <Field label="Country" help="Where we ship your order">
      <Combobox
        name="country"
        placeholder="Search countries"
        options={countries}
        noMatches='No country matches "{query}"'
      />
    </Field>
  );
}`;

export const comboboxFamily: FamilyContent = {
  slug: "combobox",
  intro: (
    <>
      <p>
        A combobox is a field you type into to find one choice in a long list,
        such as a country. Typing keeps the rows whose name holds the typed
        letters anywhere, ignoring capitals and accents, and marks those
        letters.
      </p>
      <p>
        Only a row can be chosen. Letters typed and not chosen are dropped when
        focus leaves or on Escape. For a short list, use a select.
      </p>
      {goesInsideAField}
    </>
  ),
  tryIt: (
    <>
      Type into any combobox below, or press the down arrow in it to see every
      row. With a mouse, point at a row to see it sink to the stone ground.
    </>
  ),
  states: <ComboboxStates />,
  usage: {
    prose: (
      <>
        <p>
          Give it <Code>value</Code> and <Code>onValueChange</Code> when your
          app holds the choice, or <Code>defaultValue</Code> when the combobox
          can hold it. With a <Code>name</Code>, it sends the chosen value with
          its form.
        </p>
        <p>
          A screen reader is told how many rows match, or that none do. Its
          words can be translated: <Code>noMatches</Code>, where{" "}
          <Code>{"{query}"}</Code> is the typed text, <Code>matchCount</Code>,
          where <Code>{"{count}"}</Code> is the number, and the names of its two
          buttons, <Code>clearName</Code> and <Code>showAllName</Code>.
        </p>
      </>
    ),
    code: usage,
    label: "Using Combobox inside a Field",
  },
  props: [
    {
      component: "Combobox",
      props: [
        {
          name: "options",
          type: "readonly { value: string; label: string; disabled?: boolean }[]",
          description:
            "Required. The rows, in order. Typing matches against each label. A disabled row is drawn grey.",
        },
        {
          name: "placeholder",
          type: "string",
          description: "Shown in the input while it is empty.",
        },
        {
          name: "value",
          type: "string | null",
          description:
            "The chosen value, when your app holds it. null empties the input.",
        },
        {
          name: "defaultValue",
          type: "string | null",
          description: "The value chosen at first, when the combobox holds it.",
        },
        {
          name: "onValueChange",
          type: "(value: string | null) => void",
          description:
            "Called with the value a person chooses, or null when they clear it.",
        },
        {
          name: "name",
          type: "string",
          description: "Sends the chosen value with its form.",
        },
        {
          name: "required",
          type: "boolean",
          description:
            "Marks a choice as needed. A form will not send it empty.",
        },
        {
          name: "noMatches",
          type: "string",
          description:
            'The line shown and read out when nothing matches. {query} is the typed text. When left out: Nothing matches "{query}".',
        },
        {
          name: "matchCount",
          type: "{ one: string; other: string }",
          description:
            "What a screen reader is told about the rows that match. {count} is the number. When left out: {count} match, and {count} matches.",
        },
        {
          name: "clearName",
          type: "string",
          description: "The name of the ✕ button. When left out: Clear.",
        },
        {
          name: "showAllName",
          type: "string",
          description: "The name of the arrow button. When left out: Show all.",
        },
        {
          name: "className",
          type: "string",
          description:
            "Classes for the field around the input and its buttons.",
        },
        {
          name: "classNames",
          type: "{ control, input, clear, arrow, positioner, popup, option, optionMark, optionText, match, empty, status }",
          description: "Classes for each part, each a string.",
        },
      ],
    },
  ],
  keyboard: {
    rows: [
      {
        keys: ["Tab", "Shift+Tab"],
        does: "Moves to and from the input. A disabled combobox is skipped.",
      },
      {
        keys: ["Letters"],
        does: "Opens the list and keeps the rows that hold the typed letters, with the first match highlighted.",
      },
      {
        keys: ["Down arrow"],
        does: "Opens the list with the first row highlighted.",
      },
      {
        keys: ["Up arrow", "Down arrow"],
        does: "In an open list, moves between rows.",
      },
      {
        keys: ["Enter"],
        does: "Chooses the highlighted row, puts its name in the input and closes the list.",
      },
      {
        keys: ["Escape"],
        does: "Closes the list and drops what was typed. Focus stays in the input.",
      },
    ],
  },
};
