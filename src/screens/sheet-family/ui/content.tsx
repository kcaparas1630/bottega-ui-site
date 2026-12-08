import { Code } from "@/shared/rich-text";
import { type FamilyContent } from "@/widgets/documentation-page";
import { SheetStates } from "./sheet-specimens";

const usage = `"use client";

import { Button, Checkbox, CheckboxGroup, Sheet } from "bottega-ui";
import { useState } from "react";

export function Filters({ onApply }: { onApply: (chosen: string[]) => void }) {
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState<string[]>([]);

  return (
    <Sheet
      trigger={<Button>Filters</Button>}
      title="Filters"
      side="end"
      open={open}
      onOpenChange={setOpen}
    >
      <CheckboxGroup legend="Delivery" value={chosen} onValueChange={setChosen}>
        <Checkbox value="today" label="Arrives today" />
        <Checkbox value="returns" label="Free returns" />
      </CheckboxGroup>
      <Button
        variant="primary"
        onClick={() => {
          onApply(chosen);
          setOpen(false);
        }}
      >
        Show results
      </Button>
    </Sheet>
  );
}`;

export const sheetFamily: FamilyContent = {
  slug: "sheet",
  intro: (
    <>
      <p>
        A sheet is a panel that opens over the page from an edge. On a phone it
        rises from the bottom; on wider screens it opens against the start or
        end side, full height.
      </p>
      <p>
        It is a dialog named by its title. It closes with its close button,
        Escape, a press outside or a swipe toward its edge, and focus then goes
        back to the button that opened it.
      </p>
    </>
  ),
  tryIt: (
    <>
      Press any button below to open the real sheet, then close it any way you
      like. On a phone, drag the grip down.
    </>
  ),
  states: <SheetStates />,
  usage: {
    prose: (
      <>
        <p>
          Pass the button that opens it as <Code>trigger</Code>. A sheet holds
          its own open state; give it <Code>open</Code> and{" "}
          <Code>onOpenChange</Code> when your app needs to close it, such as
          after a filter is applied.
        </p>
        <p>
          <Code>side</Code> follows the page&apos;s reading direction, so in a
          right-to-left page a start sheet opens against the right edge and
          swipes away to the right. <Code>closeName</Code> translates the name
          of its close button.
        </p>
      </>
    ),
    code: usage,
    label: "Using Sheet",
  },
  props: [
    {
      component: "Sheet",
      props: [
        {
          name: "trigger",
          type: "ReactElement",
          description:
            "Required. The button that opens the sheet. Focus returns to it when the sheet closes.",
        },
        {
          name: "title",
          type: "ReactNode",
          description: "Required. Names the sheet, beside its close button.",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "What the sheet holds, under its title.",
        },
        {
          name: "side",
          type: '"start" | "end"',
          description:
            "The edge it opens against from 40rem wide. Start when left out. On a phone it rises from the bottom either way.",
        },
        {
          name: "open",
          type: "boolean",
          description: "Whether it is open, when your app holds it.",
        },
        {
          name: "defaultOpen",
          type: "boolean",
          description: "Whether it starts open, when the sheet holds it.",
        },
        {
          name: "onOpenChange",
          type: "(open: boolean) => void",
          description: "Called when a person opens or closes it.",
        },
        {
          name: "closeName",
          type: "string",
          description: "Names the close button. “Close” when left out.",
        },
        {
          name: "className",
          type: "string",
          description: "Classes for the panel.",
        },
        {
          name: "classNames",
          type: "{ backdrop, viewport, popup, grip, header, title, close, body }",
          description: "Classes for each part, each a string.",
        },
      ],
    },
  ],
  keyboard: {
    rows: [
      {
        keys: ["Enter"],
        does: "On the trigger, opens the sheet with focus on its close button.",
      },
      {
        keys: ["Tab"],
        does: "Moves between the controls in the open sheet. Focus stays inside it until it closes.",
      },
      {
        keys: ["Escape"],
        does: "Closes the sheet and returns focus to the trigger.",
      },
    ],
  },
};
