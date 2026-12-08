import { Code } from "@/shared/rich-text";
import { type FamilyContent } from "@/widgets/documentation-page";
import { MenuStates } from "./menu-specimens";

const usage = `"use client";

import { Button, Menu, MenuItem, MenuSeparator } from "bottega-ui";

export function OrderActions({
  onDuplicate,
  onCancel,
}: {
  onDuplicate: () => void;
  onCancel: () => void;
}) {
  return (
    <Menu trigger={<Button>Order #2041</Button>} label="Order actions">
      <MenuItem onSelect={onDuplicate}>Duplicate order</MenuItem>
      <MenuItem disabled>Export as PDF</MenuItem>
      <MenuSeparator />
      <MenuItem destructive onSelect={onCancel}>
        Cancel order
      </MenuItem>
    </Menu>
  );
}`;

export const menuFamily: FamilyContent = {
  slug: "menu",
  intro: (
    <>
      <p>
        A menu is a list of actions that opens from a button, such as Duplicate
        order or Cancel order on an order. Choosing a row does it and closes the
        menu. Nothing is kept afterwards; for a value a form sends, use a
        select.
      </p>
      <p>
        MenuItem is one row. MenuSeparator splits rows, and MenuGroup puts rows
        under a heading.
      </p>
    </>
  ),
  tryIt: (
    <>
      Open any menu below with a click, a tap or the Down arrow, then move
      through its rows with the arrow keys or by typing a letter.
    </>
  ),
  states: <MenuStates />,
  usage: {
    prose: (
      <>
        <p>
          Pass any button as <Code>trigger</Code> and name the list with{" "}
          <Code>label</Code>, which a screen reader reads when it opens. Each{" "}
          <Code>MenuItem</Code> runs its <Code>onSelect</Code>, closes the menu
          and returns focus to the button.
        </p>
        <p>
          Give it <Code>open</Code> and <Code>onOpenChange</Code> when your app
          decides whether it is open.
        </p>
      </>
    ),
    code: usage,
    label: "Using Menu",
  },
  props: [
    {
      component: "Menu",
      props: [
        {
          name: "trigger",
          type: "ReactElement",
          description: "Required. The button that opens the menu.",
        },
        {
          name: "label",
          type: "string",
          description: "Required. Names the list for a screen reader.",
        },
        {
          name: "children",
          type: "ReactNode",
          description:
            "Required. The rows: MenuItem, MenuSeparator and MenuGroup.",
        },
        {
          name: "open",
          type: "boolean",
          description: "Whether it is open, when your app holds it.",
        },
        {
          name: "defaultOpen",
          type: "boolean",
          description: "Whether it starts open, when the menu holds it.",
        },
        {
          name: "onOpenChange",
          type: "(open: boolean) => void",
          description: "Called when the menu opens or closes.",
        },
        {
          name: "className",
          type: "string",
          description: "Classes for the list.",
        },
        {
          name: "classNames",
          type: "{ positioner, popup }",
          description: "Classes for each part, each a string.",
        },
      ],
    },
    {
      component: "MenuItem",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "Required. What the row says.",
        },
        {
          name: "onSelect",
          type: "() => void",
          description: "Called when a person chooses the row.",
        },
        {
          name: "disabled",
          type: "boolean",
          description:
            "Greys the row. The arrow keys still reach it, and choosing it does nothing.",
        },
        {
          name: "destructive",
          type: "boolean",
          description:
            "Draws the row in Signal Red, for an action that removes or cancels something.",
        },
        {
          name: "className",
          type: "string",
          description: "Classes for the row.",
        },
      ],
    },
    {
      component: "MenuSeparator",
      props: [
        {
          name: "className",
          type: "string",
          description: "Classes for the separator.",
        },
      ],
    },
    {
      component: "MenuGroup",
      props: [
        {
          name: "label",
          type: "ReactNode",
          description:
            "Required. The heading over the rows, which names the group.",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "Required. The rows in the group.",
        },
        {
          name: "classNames",
          type: "{ group, label }",
          description: "Classes for each part, each a string.",
        },
      ],
    },
  ],
  keyboard: {
    rows: [
      {
        keys: ["Tab"],
        does: "Moves to the button. In an open menu, closes it without choosing.",
      },
      {
        keys: ["Enter", "Space", "Down arrow"],
        does: "Opens the menu with its first row highlighted.",
      },
      {
        keys: ["Up arrow"],
        does: "Opens the menu with its last row highlighted.",
      },
      {
        keys: ["Up arrow", "Down arrow"],
        does: "In an open menu, moves between rows, disabled ones included, and wraps at the ends.",
      },
      { keys: ["Home", "End"], does: "Moves to the first or last row." },
      {
        keys: ["Letters"],
        does: "Typing the first letter of a row moves to it.",
      },
      {
        keys: ["Enter"],
        does: "Chooses the highlighted row, closes the menu and returns focus to the button. A disabled row does nothing.",
      },
      {
        keys: ["Escape"],
        does: "Closes the menu without choosing and returns focus to the button.",
      },
    ],
  },
};
