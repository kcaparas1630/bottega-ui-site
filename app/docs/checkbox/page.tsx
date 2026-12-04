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
import { ComponentGroup } from "../_family/component-group";
import { familyMetadata } from "../families";
import { CheckboxGroupStates, CheckboxStates } from "./specimens";

export const metadata = familyMetadata("checkbox");

const usage = `"use client";

import { Checkbox, CheckboxGroup } from "bottega-ui";
import { useState } from "react";

export function Extras() {
  const [extras, setExtras] = useState(["wrap"]);

  return (
    <CheckboxGroup
      legend="Extras for this order"
      help="Each one is free"
      allValues={["wrap", "card", "note"]}
      value={extras}
      onValueChange={setExtras}
    >
      <Checkbox selectsAll label="All three extras" />
      <Checkbox value="wrap" label="Gift wrap" />
      <Checkbox value="card" label="A hand-written card" />
      <Checkbox value="note" label="A delivery note" />
    </CheckboxGroup>
  );
}`;

const classNamesType = "{ root, label, box, mark, labelText, help, error }";

export default function CheckboxPage() {
  return (
    <FamilyPage
      slug="checkbox"
      intro={
        <>
          <p>
            A checkbox turns one thing on or off, such as gift wrap on an order.
            CheckboxGroup gathers several under one legend, with shared help, a
            shared error and the values chosen as one list.
          </p>
          <p>
            Use a checkbox when the choice is applied with the rest of a form.
            For a setting that takes effect at once, use a switch; for one
            choice out of several, a radio group.
          </p>
        </>
      }
    >
      <DocSection id="states" heading="Every state">
        <TryIt>
          Point at, Tab to and check any checkbox below. Hover and focus are the
          component&apos;s own, and pressing the label checks the box too.
        </TryIt>
        <ComponentGroup component="Checkbox">
          <CheckboxStates />
        </ComponentGroup>
        <ComponentGroup component="CheckboxGroup">
          <CheckboxGroupStates />
        </ComponentGroup>
      </DocSection>

      <DocSection id="usage" heading="Use it">
        <Prose>
          <p>
            In a group, give each checkbox a <Code>value</Code> and the group
            every value in <Code>allValues</Code>. A checkbox with{" "}
            <Code>selectsAll</Code> then checks or unchecks them all, and shows
            itself as mixed when only some are checked. Outside a group, set{" "}
            <Code>mixed</Code> yourself.
          </p>
          <p>
            A checked checkbox sends its <Code>name</Code> and{" "}
            <Code>value</Code> with its form.
          </p>
        </Prose>
        <CodeBlock code={usage} label="Using CheckboxGroup and Checkbox" />
      </DocSection>

      <DocSection id="props" heading="Props">
        <PropsTable
          component="Checkbox"
          props={[
            {
              name: "label",
              type: "ReactNode",
              description:
                "Required. Names the checkbox; pressing it checks the box.",
            },
            {
              name: "help",
              type: "ReactNode",
              description:
                "Help under the label, which describes the checkbox.",
            },
            {
              name: "error",
              type: "ReactNode",
              description: "Makes the checkbox invalid and shows the message.",
            },
            {
              name: "checked",
              type: "boolean",
              description: "Whether it is checked, when your app holds it.",
            },
            {
              name: "defaultChecked",
              type: "boolean",
              description:
                "Whether it starts checked, when the checkbox holds it.",
            },
            {
              name: "onCheckedChange",
              type: "(checked: boolean) => void",
              description: "Called when a person checks or unchecks it.",
            },
            {
              name: "mixed",
              type: "boolean",
              description:
                "Shows the mixed state: some, but not all, of what it stands for is checked.",
            },
            {
              name: "selectsAll",
              type: "boolean",
              description:
                "Inside a group, makes this the checkbox that checks or unchecks every option, and works out its mixed state for you.",
            },
            {
              name: "disabled",
              type: "boolean",
              description:
                "Greys it, takes it out of the Tab order and stops it changing.",
            },
            {
              name: "required",
              type: "boolean",
              description: "Marks it as needed.",
            },
            {
              name: "name",
              type: "string",
              description: "The name it sends with its form when checked.",
            },
            {
              name: "value",
              type: "string",
              description:
                "The value it sends with its form, and its value inside a group.",
            },
            {
              name: "className",
              type: "string",
              description: "Classes for the checkbox as a whole.",
            },
            {
              name: "classNames",
              type: classNamesType,
              description: "Classes for each part, each a string.",
            },
          ]}
        />
        <PropsTable
          component="CheckboxGroup"
          props={[
            {
              name: "legend",
              type: "ReactNode",
              description: "Required. Names the group.",
            },
            {
              name: "help",
              type: "ReactNode",
              description: "Help under the legend, which describes the group.",
            },
            {
              name: "error",
              type: "ReactNode",
              description:
                "Describes the group and marks each checkbox in it invalid.",
            },
            {
              name: "value",
              type: "string[]",
              description: "The values checked, when your app holds them.",
            },
            {
              name: "defaultValue",
              type: "string[]",
              description:
                "The values checked at first, when the group holds them.",
            },
            {
              name: "onValueChange",
              type: "(value: string[]) => void",
              description: "Called with every value checked after each change.",
            },
            {
              name: "allValues",
              type: "string[]",
              description:
                "Every value in the group. The checkbox with selectsAll needs it.",
            },
            {
              name: "disabled",
              type: "boolean",
              description: "Disables every checkbox in the group.",
            },
            {
              name: "children",
              type: "ReactNode",
              description: "Required. The checkboxes.",
            },
            {
              name: "className",
              type: "string",
              description: "Classes for the group as a whole.",
            },
            {
              name: "classNames",
              type: "{ root, legend, help, error }",
              description: "Classes for each part, each a string.",
            },
          ]}
        />
      </DocSection>

      <DocSection id="keyboard" heading="Keyboard">
        <KeyboardTable
          rows={[
            {
              keys: ["Tab"],
              does: "Moves to the next checkbox, including each one in a group. A disabled one is skipped.",
            },
            {
              keys: ["Space"],
              does: "Checks or unchecks it. On the checkbox that selects all, checks or unchecks every option.",
            },
          ]}
        />
      </DocSection>
    </FamilyPage>
  );
}
