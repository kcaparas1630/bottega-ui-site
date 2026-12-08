import { ComponentStates } from "@/shared/specimen";
import { Code } from "@/shared/rich-text";
import { type FamilyContent } from "@/widgets/documentation-page";
import { PopoverCloseStates, PopoverStates } from "./popover-specimens";

const usage = `"use client";

import {
  Button,
  Checkbox,
  CheckboxGroup,
  Popover,
  PopoverClose,
} from "bottega-ui";
import { useState } from "react";

export function StatusFilter({
  apply,
}: {
  apply: (statuses: string[]) => void;
}) {
  const [open, setOpen] = useState(false);
  const [statuses, setStatuses] = useState(["paid"]);

  return (
    <Popover
      trigger={<Button>Status</Button>}
      title="Status"
      open={open}
      onOpenChange={setOpen}
    >
      <CheckboxGroup
        legend="Show orders that are"
        value={statuses}
        onValueChange={setStatuses}
      >
        <Checkbox value="paid" label="Paid" />
        <Checkbox value="refunded" label="Refunded" />
      </CheckboxGroup>
      <div className="flex gap-2">
        <PopoverClose render={<Button>Cancel</Button>} />
        <Button
          variant="primary"
          onClick={() => {
            apply(statuses);
            setOpen(false);
          }}
        >
          Apply
        </Button>
      </div>
    </Popover>
  );
}`;

export const popoverFamily: FamilyContent = {
  slug: "popover",
  intro: (
    <>
      <p>
        A popover is a panel that opens from a button you pass it and holds
        anything, such as a share form, an account menu or a filter. It dims
        nothing, so the page stays usable behind it.
      </p>
      <p>
        It has no close button. A press outside, its button again or Escape
        closes it, and PopoverClose turns your own Cancel button into one that
        closes it too. For a short note beside a label, use a tooltip.
      </p>
    </>
  ),
  tryIt: (
    <>
      Press or Tab to any button below to open its popover, then close it with a
      press outside, the button again or Escape.
    </>
  ),
  states: (
    <>
      <ComponentStates component="Popover" />
      <PopoverStates />
      <ComponentStates component="PopoverClose" />
      <PopoverCloseStates />
    </>
  ),
  usage: {
    prose: (
      <>
        <p>
          Pass any button as <Code>trigger</Code>. It keeps its own{" "}
          <Code>onClick</Code> and classes, and is announced as opening a
          dialog. Name the popover with a <Code>title</Code>, or with a{" "}
          <Code>label</Code> when it has no title to draw; it takes one of the
          two.
        </p>
        <p>
          It opens below its button, lined up with the button&apos;s start or
          end edge, and above it when there is no room below. On a screen too
          narrow to fit it from either edge, it fills the width less 16px each
          side. It fades in, and appears without motion under reduced motion.
        </p>
      </>
    ),
    code: usage,
    label: "Using Popover and PopoverClose",
  },
  props: [
    {
      component: "Popover",
      props: [
        {
          name: "trigger",
          type: "ReactElement",
          description:
            "Required. The button that opens and closes it. Its own click handler and classes still apply.",
        },
        {
          name: "title",
          type: "ReactNode",
          description:
            "Names the popover and is drawn at its top. Give a title or a label.",
        },
        {
          name: "label",
          type: "string",
          description:
            "Names a popover with no title, for a screen reader. Nothing is drawn.",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "What it holds, under the title.",
        },
        {
          name: "open",
          type: "boolean",
          description: "Whether it is open, when your app holds it.",
        },
        {
          name: "defaultOpen",
          type: "boolean",
          description: "Whether it starts open, when the popover holds it.",
        },
        {
          name: "onOpenChange",
          type: "(open: boolean) => void",
          description: "Called when it opens or closes.",
        },
        {
          name: "arrow",
          type: "boolean",
          description:
            "Draws an arrow with its tip on the centre of the button, and opens 12px from it instead of 8px.",
        },
        {
          name: "className",
          type: "string",
          description: "Classes for the panel.",
        },
        {
          name: "classNames",
          type: "{ positioner, popup, arrow, title, description, body }",
          description: "Classes for each part, each a string.",
        },
      ],
    },
    {
      component: "PopoverClose",
      props: [
        {
          name: "render",
          type: "ReactElement",
          description:
            "Required. The button to turn into one that closes the popover, such as your Cancel button.",
        },
      ],
    },
  ],
  keyboard: {
    rows: [
      {
        keys: ["Tab"],
        does: "Moves to the button that opens it. Inside an open popover, moves to its next control.",
      },
      {
        keys: ["Space", "Enter"],
        does: "Opens it and puts focus on its first control, or on the panel when there is nothing to press.",
      },
      {
        keys: ["Escape"],
        does: "Closes it and returns focus to its button.",
      },
    ],
  },
};
