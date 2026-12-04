import { CodeBlock } from "../../code-block";
import {
  Code,
  DocSection,
  FamilyPage,
  KeyboardTable,
  PropsTable,
  Prose,
  TryIt,
} from "../_family/doc-parts";
import { familyMetadata } from "@/shared/site-map";
import { SelectStatesWhenLoaded } from "../field/specimens";

export const metadata = familyMetadata("select");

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

export default function SelectPage() {
  return (
    <FamilyPage
      slug="select"
      intro={
        <>
          <p>
            A select chooses one option from a fixed list. Its list opens under
            the trigger, and an option can be disabled while still being
            reachable.
          </p>
          <p>
            It goes inside a{" "}
            <a
              href="/docs/field"
              className="font-bold text-sign-ink underline decoration-2 underline-offset-4"
            >
              Field
            </a>
            , which gives it its label, help and error.
          </p>
        </>
      }
    >
      <DocSection id="states" heading="Every state">
        <TryIt>
          Open any select below with a click, a tap or the Down arrow. With a
          mouse, point at one to see it sink to the stone ground.
        </TryIt>
        <SelectStatesWhenLoaded />
      </DocSection>

      <DocSection id="usage" heading="Use it">
        <Prose>
          <p>
            Give it <Code>value</Code> and <Code>onValueChange</Code> when your
            app holds the choice, or <Code>defaultValue</Code> when the select
            can hold it. With a <Code>name</Code>, it sends the chosen value
            with its form.
          </p>
        </Prose>
        <CodeBlock code={usage} label="Using Select inside a Field" />
      </DocSection>

      <DocSection id="props" heading="Props">
        <PropsTable
          component="Select"
          props={[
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
              description:
                "The value chosen at first, when the select holds it.",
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
          ]}
        />
      </DocSection>

      <DocSection id="keyboard" heading="Keyboard">
        <KeyboardTable
          rows={[
            {
              keys: ["Tab", "Shift+Tab"],
              does: "Moves to and from the trigger. A disabled select is skipped.",
            },
            {
              keys: ["Down arrow"],
              does: "Opens the list.",
            },
            {
              keys: ["Up arrow", "Down arrow", "End"],
              does: "In an open list, moves between options, disabled ones included.",
            },
            {
              keys: ["Enter"],
              does: "Chooses the highlighted option, closes the list and returns focus to the trigger. A disabled option is not chosen.",
            },
            {
              keys: ["Escape"],
              does: "Closes the list without choosing.",
            },
            {
              keys: ["Letters"],
              does: "Typing the first letters of an option moves to it.",
            },
          ]}
        />
      </DocSection>
    </FamilyPage>
  );
}
