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
import { familyMetadata } from "../families";
import { ButtonStates } from "./specimens";

export const metadata = familyMetadata("button");

const usage = `"use client";

import { Button } from "bottega-ui";

export function OrderActions({
  placing,
  onPlace,
  onBack,
}: {
  placing: boolean;
  onPlace: () => void;
  onBack: () => void;
}) {
  return (
    <div className="flex gap-3">
      <Button onClick={onBack}>Back to cart</Button>
      <Button variant="primary" forward loading={placing} onClick={onPlace}>
        Place order
      </Button>
    </div>
  );
}`;

export default function ButtonPage() {
  return (
    <FamilyPage
      slug="button"
      intro={
        <>
          <p>
            A button does one thing when it is pressed. There are three
            variants: quiet for most actions, primary for the one action on a
            screen that moves a person on, and destructive for an action that
            destroys something.
          </p>
          <p>
            Buttons are 48px tall with a 2px ink edge and a bold label, so they
            read at a glance and are easy to hit.
          </p>
        </>
      }
    >
      <DocSection id="states" heading="Every state">
        <TryIt>
          Point at, Tab to and press any button below. Hover, focus and pressed
          are the component&apos;s own: pressed turns every variant ink and
          drops it 1px.
        </TryIt>
        <ButtonStates />
      </DocSection>

      <DocSection id="usage" heading="Use it">
        <Prose>
          <p>
            A button with no <Code>variant</Code> is quiet. Its{" "}
            <Code>type</Code> is <Code>&quot;button&quot;</Code> unless you set
            it, so it never submits a form by accident. Set{" "}
            <Code>loading</Code> while the work it started is running, rather
            than disabling it.
          </p>
        </Prose>
        <CodeBlock code={usage} label="Using Button" />
      </DocSection>

      <DocSection id="props" heading="Props">
        <PropsTable
          component="Button"
          note={
            <>
              Button also takes every prop of a{" "}
              <Code>&lt;button&gt;</Code> element, such as{" "}
              <Code>onClick</Code>, <Code>type</Code> and <Code>ref</Code>.
            </>
          }
          props={[
            {
              name: "variant",
              type: '"quiet" | "primary" | "destructive"',
              description:
                "Its role. Quiet when left out; primary for the forward action; destructive for an action that destroys something.",
            },
            {
              name: "forward",
              type: "boolean",
              description:
                "Adds the forward arrow after the label. Not allowed on a destructive button.",
            },
            {
              name: "loading",
              type: "boolean",
              description:
                "Shows the loading mark, marks the button busy and ignores presses, while keeping it focusable.",
            },
            {
              name: "disabled",
              type: "boolean",
              description:
                "Greys the button, takes it out of the Tab order and ignores presses.",
            },
            {
              name: "className",
              type: "string",
              description: "Classes that win over the package's own.",
            },
            {
              name: "children",
              type: "ReactNode",
              description: "The label.",
            },
          ]}
        />
      </DocSection>

      <DocSection id="keyboard" heading="Keyboard">
        <KeyboardTable
          rows={[
            {
              keys: ["Tab"],
              does: "Moves to the button. A disabled button is skipped; a loading one is not.",
            },
            { keys: ["Enter", "Space"], does: "Presses it." },
            {
              keys: ["Space"],
              does: "Held down on a forward button, sends its arrow departing, as hover does.",
            },
          ]}
        />
      </DocSection>
    </FamilyPage>
  );
}
