import { Code } from "@/shared/rich-text";
import { type FamilyContent } from "@/widgets/documentation-page";
import { ButtonStates } from "./button-specimens";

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

export const buttonFamily: FamilyContent = {
  slug: "button",
  intro: (
    <>
      <p>
        A button does one thing when it is pressed. There are four variants:
        quiet for most actions, primary for the one action on a screen that
        moves a person on, destructive for an action that destroys something,
        and link for an action that sits inside a sentence.
      </p>
      <p>
        Buttons are 48px tall with a 2px ink edge and a bold label, so they read
        at a glance and are easy to hit. A link button is the height of its
        text.
      </p>
    </>
  ),
  tryIt: (
    <>
      Point at, Tab to and press any button below. Hover, focus and pressed are
      the component&apos;s own: pressed turns every variant ink and drops it
      1px.
    </>
  ),
  states: <ButtonStates />,
  usage: {
    prose: (
      <>
        <p>
          A button with no <Code>variant</Code> is quiet. Its <Code>type</Code>{" "}
          is <Code>&quot;button&quot;</Code> unless you set it, so it never
          submits a form by accident. Set <Code>loading</Code> while the work it
          started is running, rather than disabling it.
        </p>
        <p>
          To go to another page, give it your router&apos;s link in{" "}
          <Code>render</Code>, such as{" "}
          <Code>{'<Button render={<Link href="/docs" />}>'}</Code>. It renders a
          real link, announced as a link, with the variants and forward arrow of
          a button and no loading or disabled state.
        </p>
      </>
    ),
    code: usage,
    label: "Using Button",
  },
  props: [
    {
      component: "Button",
      note: (
        <>
          Button also takes every prop of a <Code>&lt;button&gt;</Code> element,
          such as <Code>onClick</Code>, <Code>type</Code> and <Code>ref</Code>.
        </>
      ),
      props: [
        {
          name: "variant",
          type: '"quiet" | "primary" | "destructive" | "link"',
          description:
            "Its role. Quiet when left out; primary for the forward action; destructive for an action that destroys something; link for an action drawn as underlined text.",
        },
        {
          name: "forward",
          type: "boolean",
          description:
            "Adds the forward arrow after the label. Not allowed on a destructive or link button.",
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
          name: "render",
          type: "ReactElement",
          description:
            "A link element, such as your router's link, to render as a link for navigation. It then takes no loading or disabled state.",
        },
        { name: "children", type: "ReactNode", description: "The label." },
      ],
    },
  ],
  keyboard: {
    rows: [
      {
        keys: ["Tab"],
        does: "Moves to the button. A disabled button is skipped; a loading one is not.",
      },
      { keys: ["Enter", "Space"], does: "Presses it." },
      {
        keys: ["Space"],
        does: "Held down on a forward button, sends its arrow departing, as hover does.",
      },
    ],
  },
};
