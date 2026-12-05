import { Code } from "@/shared/rich-text";
import {
  type FamilyContent,
  goesInsideAField,
} from "@/widgets/documentation-page";
import { SelectStates } from "./select-specimens";

const usage = `"use client";

import { Field, Select } from "bottega-ui";

const cities = [
  { value: "madrid", label: "Madrid" },
  { value: "sevilla", label: "Sevilla" },
  { value: "bilbao", label: "Bilbao", disabled: true },
];

export function CityField() {
  return (
    <Field label="City">
      <Select name="city" placeholder="Choose a city" options={cities} />
    </Field>
  );
}`;

export const selectFamily: FamilyContent = {
  slug: "select",
  intro: (
    <>
      <p>
        A select chooses one option from a fixed list. Its list opens under the
        trigger, and an option can be disabled while still being reachable.
      </p>
      {goesInsideAField}
    </>
  ),
  tryIt: (
    <>
      Open any select below with a click, a tap or the Down arrow. With a mouse,
      point at one to see it sink to the stone ground.
    </>
  ),
  states: <SelectStates />,
  usage: {
    prose: (
      <p>
        Give it <Code>value</Code> and <Code>onValueChange</Code> when your app
        holds the choice, or <Code>defaultValue</Code> when the select can hold
        it. With a <Code>name</Code>, it sends the chosen value with its form.
      </p>
    ),
    code: usage,
    label: "Using Select inside a Field",
  },
  props: [
    {
      component: "Select",
      props: [
        {
          name: "options",
          type: "readonly { value: string; label: string; disabled?: boolean }[]",
          description:
            "Required. The options, in order. A disabled option can be reached but not chosen.",
        },
        {
          name: "placeholder",
          type: "ReactNode",
          description: "Shown on the trigger while nothing is chosen.",
        },
        {
          name: "value",
          type: "string | null",
          description:
            "The chosen value, when your app holds it. null shows the placeholder again.",
        },
        {
          name: "defaultValue",
          type: "string | null",
          description: "The value chosen at first, when the select holds it.",
        },
        {
          name: "onValueChange",
          type: "(value: string | null) => void",
          description: "Called with the value a person chooses.",
        },
        {
          name: "name",
          type: "string",
          description:
            "Sends the chosen value with its form, or an empty value when nothing is chosen.",
        },
        {
          name: "required",
          type: "boolean",
          description: "Marks a choice as needed.",
        },
        {
          name: "className",
          type: "string",
          description: "Classes for the trigger.",
        },
        {
          name: "classNames",
          type: "{ trigger, value, arrow, positioner, popup, option, optionMark, optionText }",
          description: "Classes for each part, each a string.",
        },
      ],
    },
  ],
  keyboard: {
    rows: [
      {
        keys: ["Tab", "Shift+Tab"],
        does: "Moves to and from the trigger. A disabled select is skipped.",
      },
      { keys: ["Down arrow"], does: "Opens the list." },
      {
        keys: ["Up arrow", "Down arrow", "End"],
        does: "In an open list, moves between options, disabled ones included.",
      },
      {
        keys: ["Enter"],
        does: "Chooses the highlighted option, closes the list and returns focus to the trigger. A disabled option is not chosen.",
      },
      { keys: ["Escape"], does: "Closes the list without choosing." },
      {
        keys: ["Letters"],
        does: "Typing the first letters of an option moves to it.",
      },
    ],
  },
};
