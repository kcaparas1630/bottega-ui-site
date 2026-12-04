import { Code } from "@/shared/rich-text";
import { type FamilyContent } from "@/widgets/documentation-page";
import { SwitchStates } from "./switch-specimens";

const usage = `"use client";

import { Switch } from "bottega-ui";

export function DeliveryUpdates({
  on,
  onChange,
}: {
  on: boolean;
  onChange: (on: boolean) => void;
}) {
  return (
    <Switch
      label="Delivery updates by text"
      help="We send one text a day, between 8 and 8"
      checked={on}
      onCheckedChange={onChange}
    />
  );
}`;

export const switchFamily: FamilyContent = {
  slug: "switch",
  intro: (
    <>
      <p>
        A switch turns a setting on or off, and the change happens the moment it
        is pressed. It is a short line with two stops, and its thumb travels
        between them.
      </p>
      <p>
        Its label sits to the left and says what is switched on, never
        &ldquo;on&rdquo; or &ldquo;off&rdquo;.
      </p>
    </>
  ),
  tryIt: (
    <>
      Point at, Tab to and switch any of these. Hover turns the thumb stone,
      pressing turns it grey, and focus draws the ring.
    </>
  ),
  states: <SwitchStates />,
  usage: {
    prose: (
      <>
        <p>
          When your app holds the state with <Code>checked</Code>, the switch
          stays where your app puts it: <Code>onCheckedChange</Code> asks for
          the change, and you apply it. A switch that is on sends its{" "}
          <Code>name</Code> with its form; one that is off sends nothing.
        </p>
        <p>
          A switch that starts on, or is switched under reduced motion, moves
          its thumb without motion.
        </p>
      </>
    ),
    code: usage,
    label: "Using Switch",
  },
  props: [
    {
      component: "Switch",
      props: [
        {
          name: "label",
          type: "ReactNode",
          description:
            "Required. Says what is switched on. Pressing it switches the switch.",
        },
        {
          name: "help",
          type: "ReactNode",
          description: "Help under the label, which describes the switch.",
        },
        {
          name: "checked",
          type: "boolean",
          description: "Whether it is on, when your app holds it.",
        },
        {
          name: "defaultChecked",
          type: "boolean",
          description: "Whether it starts on, when the switch holds it.",
        },
        {
          name: "onCheckedChange",
          type: "(checked: boolean) => void",
          description: "Called when a person switches it.",
        },
        {
          name: "disabled",
          type: "boolean",
          description:
            "Greys it, takes it out of the Tab order and stops it changing.",
        },
        {
          name: "name",
          type: "string",
          description: "The name it sends with its form while on.",
        },
        {
          name: "className",
          type: "string",
          description: "Classes for the switch as a whole.",
        },
        {
          name: "classNames",
          type: "{ root, label, labelText, line, thumb, help }",
          description: "Classes for each part, each a string.",
        },
      ],
    },
  ],
  keyboard: {
    rows: [
      {
        keys: ["Tab"],
        does: "Moves to the switch. A disabled one is skipped.",
      },
      { keys: ["Space", "Enter"], does: "Switches it at once." },
    ],
  },
};
