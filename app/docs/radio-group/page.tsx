import { CodeBlock } from "../../code-block";
import {
  Code,
  DocSection,
  FamilyPage,
  KeyboardTable,
  Prose,
  PropsTable,
  TryIt,
} from "../_family/doc-parts";
import { familyMetadata } from "@/shared/site-map";
import { RadioGroupStates } from "./specimens";

export const metadata = familyMetadata("radio-group");

const usage = `"use client";

import { Radio, RadioGroup } from "bottega-ui";
import { useState } from "react";

export function DeliverySpeed() {
  const [speed, setSpeed] = useState("standard");

  return (
    <RadioGroup
      legend="Delivery speed"
      help="Prices include VAT"
      name="speed"
      value={speed}
      onValueChange={setSpeed}
    >
      <Radio value="standard" label="Standard" help="3 to 5 working days" />
      <Radio value="express" label="Express" help="Next working day" />
    </RadioGroup>
  );
}`;

export default function RadioGroupPage() {
  return (
    <FamilyPage
      slug="radio-group"
      intro={
        <>
          <p>
            A radio group asks for exactly one choice from a short list, such as
            a delivery speed. RadioGroup holds the legend, the help and the
            error; each Radio inside it is one option, with its own label and
            optional help.
          </p>
          <p>
            Options stack under the legend, like a field. The circle is the one
            circle the house allows off a line, because a person expects it.
          </p>
        </>
      }
    >
      <DocSection id="states" heading="Every state">
        <TryIt>
          Point at, Tab to and choose any option below. Tab enters each group
          once; the arrow keys then move and choose.
        </TryIt>
        <RadioGroupStates />
      </DocSection>

      <DocSection id="usage" heading="Use it">
        <Prose>
          <p>
            Give the group a <Code>name</Code> and the chosen value goes with
            its form. Hold the choice yourself with <Code>value</Code> and{" "}
            <Code>onValueChange</Code>, or let the group hold it with{" "}
            <Code>defaultValue</Code>.
          </p>
        </Prose>
        <CodeBlock code={usage} label="Using RadioGroup and Radio" />
      </DocSection>

      <DocSection id="props" heading="Props">
        <PropsTable
          component="RadioGroup"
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
                "Makes the group invalid and describes it with the message.",
            },
            {
              name: "value",
              type: "string",
              description: "The chosen value, when your app holds it.",
            },
            {
              name: "defaultValue",
              type: "string",
              description:
                "The value chosen at first, when the group holds it.",
            },
            {
              name: "onValueChange",
              type: "(value: string) => void",
              description: "Called with the value a person chooses.",
            },
            {
              name: "name",
              type: "string",
              description:
                "Sends the chosen value with its form under this name.",
            },
            {
              name: "required",
              type: "boolean",
              description: "Tells assistive technology a choice is needed.",
            },
            {
              name: "disabled",
              type: "boolean",
              description:
                "Disables every option, and takes the group out of the Tab order.",
            },
            {
              name: "children",
              type: "ReactNode",
              description: "Required. The Radio options.",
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
        <PropsTable
          component="Radio"
          props={[
            {
              name: "value",
              type: "string",
              description: "Required. The value this option stands for.",
            },
            {
              name: "label",
              type: "ReactNode",
              description:
                "Required. Names the option; pressing it chooses the option.",
            },
            {
              name: "help",
              type: "ReactNode",
              description: "Help under the label, which describes the option.",
            },
            {
              name: "disabled",
              type: "boolean",
              description:
                "Disables this option alone. The arrow keys skip it.",
            },
            {
              name: "className",
              type: "string",
              description: "Classes for the option as a whole.",
            },
            {
              name: "classNames",
              type: "{ root, label, ring, mark, labelText, help }",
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
              does: "Enters the group once, on the chosen option or else the first, and leaves it on the next press. A disabled group is skipped.",
            },
            {
              keys: ["Down arrow", "Right arrow"],
              does: "Moves to the next option and chooses it, skipping a disabled one, and wraps from the last to the first.",
            },
            {
              keys: ["Up arrow", "Left arrow"],
              does: "Moves to the previous option and chooses it, and wraps from the first to the last.",
            },
          ]}
        />
      </DocSection>
    </FamilyPage>
  );
}
