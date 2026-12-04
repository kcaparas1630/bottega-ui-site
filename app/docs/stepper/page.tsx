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
import { StepperStates } from "./specimens";

export const metadata = familyMetadata("stepper");

const usage = `"use client";

import { Stepper } from "bottega-ui";

const steps = ["Cart", "Delivery", "Payment", "Review"];

export function CheckoutProgress({
  current,
  reached,
  onReturn,
}: {
  current: number;
  reached: number;
  onReturn: (index: number) => void;
}) {
  return (
    <Stepper
      label="Checkout progress"
      steps={steps}
      current={current}
      reached={reached}
      onReturn={onReturn}
    />
  );
}`;

export default function StepperPage() {
  return (
    <FamilyPage
      slug="stepper"
      intro={
        <>
          <p>
            A stepper shows where a person is in a task of several steps, such
            as a checkout. It is the line itself: one continuous band with a
            stop for each step, yellow where the person has been and grey where
            they are going.
          </p>
          <p>
            It reads as an ordered list with exactly one current step, and
            announces each change of step politely. It shows progress; the
            content of each step is yours, and sits below it.
          </p>
        </>
      }
    >
      <DocSection id="states" heading="Every state">
        <TryIt>
          Move the first stepper with its buttons, then tap a done stop, or Tab
          to it and press it, to go back. With a mouse, point at a done stop to
          see its label underline and its mark deepen.
        </TryIt>
        <StepperStates />
      </DocSection>

      <DocSection id="usage" heading="Use it">
        <Prose>
          <p>
            Your app holds the step: pass its index as <Code>current</Code>,
            counting from 0. Pass <Code>reached</Code> to remember how far the
            person got after they go back, and <Code>complete</Code> once the
            last step is done.
          </p>
          <p>
            Pass <Code>onReturn</Code> to let a person go back: each done stop
            becomes a button that calls it with that step&apos;s index. Without
            it, the stepper adds nothing to the Tab order. A completed stepper
            offers no way back.
          </p>
        </Prose>
        <CodeBlock code={usage} label="Using Stepper" />
      </DocSection>

      <DocSection id="props" heading="Props">
        <PropsTable
          component="Stepper"
          props={[
            {
              name: "steps",
              type: "readonly string[]",
              description: "Required. The label of each step, in order.",
            },
            {
              name: "current",
              type: "number",
              description: "Required. The index of the current step, from 0.",
            },
            {
              name: "reached",
              type: "number",
              description:
                "The index of the furthest step reached. Stops between it and the current one stay done. Ignored when it is behind the current step.",
            },
            {
              name: "complete",
              type: "boolean",
              description: "Marks every step done and announces it.",
            },
            {
              name: "onReturn",
              type: "(index: number) => void",
              description:
                "Makes each done stop a button that calls this with its index.",
            },
            {
              name: "label",
              type: "string",
              description: "Names the list of steps. “Progress” when left out.",
            },
            {
              name: "positionText",
              type: '"step and position" | "position only"',
              description:
                "What a narrow stepper shows under its stops: the current step's name and “Step 2 of 4”, or the position alone.",
            },
            {
              name: "statusNames",
              type: "{ done?, current?, next?, later? }",
              description:
                "Words for each stop's status, each a string. “Done”, “In progress”, “Next” and “Later” when left out.",
            },
            {
              name: "positionName",
              type: "(position: number, total: number) => string",
              description: "Words for the position, such as “Step 2 of 4”.",
            },
            {
              name: "announcementName",
              type: "(label: string, position: number, total: number) => string",
              description:
                "Words announced when the step changes, such as “Delivery, step 2 of 4”.",
            },
            {
              name: "completeName",
              type: "(total: number) => string",
              description:
                "Words shown and announced once complete, such as “All 4 steps done”.",
            },
            {
              name: "returnName",
              type: "(label: string, status: string) => string",
              description:
                "The name of a done stop's button, such as “Cart, Done, return to this step”.",
            },
            {
              name: "className",
              type: "string",
              description: "Classes for the stepper as a whole.",
            },
          ]}
        />
      </DocSection>

      <DocSection id="keyboard" heading="Keyboard">
        <Prose>
          <p>
            A stepper without <Code>onReturn</Code> has nothing to press and
            adds no stops to the Tab order.
          </p>
        </Prose>
        <KeyboardTable
          rows={[
            {
              keys: ["Tab"],
              does: "With onReturn, moves through the done stops, each a button.",
            },
            {
              keys: ["Enter", "Space"],
              does: "On a done stop, returns to its step. Focus stays on the stepper.",
            },
          ]}
        />
      </DocSection>
    </FamilyPage>
  );
}
