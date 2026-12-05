import { Code } from "@/shared/rich-text";
import { type FamilyContent } from "@/widgets/documentation-page";
import { ListStates } from "./list-specimens";

const usage = `"use client";

import { Button, List, ListRow } from "bottega-ui";

type Item = { id: string; name: string; quantity: string; total: string };

export function OrderLines({
  items,
  onRemove,
}: {
  items: Item[];
  onRemove: (id: string) => void;
}) {
  return (
    <List label="Your order" empty="Your cart is empty">
      {items.map((item) => (
        <ListRow
          key={item.id}
          title={item.name}
          detail={item.quantity}
          value={item.total}
          action={<Button onClick={() => onRemove(item.id)}>Remove</Button>}
        />
      ))}
    </List>
  );
}`;

export const listFamily: FamilyContent = {
  slug: "list",
  intro: (
    <>
      <p>
        A list shows rows of information of the same kind, such as the lines of
        an order or a person&apos;s saved addresses. Each ListRow has a title,
        and may have a detail under it, a value at its end and one action.
      </p>
      <p>
        Rows are separated by rules, never boxed into cards. A list with no rows
        says so, in your words.
      </p>
    </>
  ),
  tryIt: (
    <>
      Tab through the row actions below, and press Deliver here to move the
      selected row.
    </>
  ),
  states: <ListStates />,
  usage: {
    prose: (
      <>
        <p>
          A list is named by its <Code>label</Code> and reads as a list of its
          rows. <Code>empty</Code> is required: it is shown in place of the list
          when there are no rows, including when every row is left out.
        </p>
        <p>
          Rows are not pressable themselves. Put the action in{" "}
          <Code>action</Code>, usually a quiet Button, and mark the chosen row
          with <Code>selected</Code>.
        </p>
      </>
    ),
    code: usage,
    label: "Using List and ListRow",
  },
  props: [
    {
      component: "List",
      props: [
        {
          name: "label",
          type: "string",
          description: "Required. Names the list.",
        },
        {
          name: "empty",
          type: "ReactNode",
          description:
            "Required. Shown instead of the list when it has no rows.",
        },
        {
          name: "selectedName",
          type: "string",
          description:
            "The word assistive technology hears before a selected row. “Selected” when left out.",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "The ListRow rows.",
        },
        {
          name: "className",
          type: "string",
          description: "Classes for the list, or for the empty message.",
        },
      ],
    },
    {
      component: "ListRow",
      props: [
        {
          name: "title",
          type: "ReactNode",
          description: "Required. The row's main text.",
        },
        {
          name: "detail",
          type: "ReactNode",
          description: "Secondary text under the title.",
        },
        {
          name: "value",
          type: "ReactNode",
          description: "A figure at the end of the row, such as a price.",
        },
        {
          name: "action",
          type: "ReactNode",
          description:
            "One control at the end of the row, usually a quiet Button.",
        },
        {
          name: "selected",
          type: "boolean",
          description:
            "Marks the row selected, with the stone fill and the ink check.",
        },
        {
          name: "className",
          type: "string",
          description: "Classes for the row.",
        },
      ],
    },
  ],
  keyboard: {
    prose: (
      <p>
        A list has no keys of its own. Tab reaches each row&apos;s action, which
        behaves as that control does.
      </p>
    ),
  },
};
