import { Code } from "@/shared/rich-text";
import { type FamilyContent } from "@/widgets/documentation-page";
import { TabsStates } from "./tabs-specimens";

const usage = `"use client";

import { Tabs } from "bottega-ui";

export function AboutTheApron({ canWrap }: { canWrap: boolean }) {
  return (
    <Tabs
      label="About the linen apron"
      tabs={[
        {
          value: "details",
          label: "Details",
          panel: <p>Washed linen in oat, with a brass buckle.</p>,
        },
        {
          value: "sizing",
          label: "Sizing",
          panel: <p>One size, with long ties.</p>,
        },
        {
          value: "gift-wrap",
          label: "Gift wrap",
          panel: <p>Brown paper and string, no plastic.</p>,
          disabled: !canWrap,
        },
        {
          value: "delivery",
          label: "Delivery",
          panel: (
            <p>
              Leaves the same day. <a href="/delivery">Delivery times</a>
            </p>
          ),
        },
      ]}
    />
  );
}`;

export const tabsFamily: FamilyContent = {
  slug: "tabs",
  intro: (
    <>
      <p>
        Tabs show one panel at a time in the same place, under a row of labels,
        such as Details, Sizing and Delivery on a product. The selected tab
        carries the rule, a short ink stroke on the line under it.
      </p>
      <p>
        You pass every tab in one list, each with its label and its panel, and
        each panel is named by its tab. The arrow keys select a tab as they
        reach it.
      </p>
    </>
  ),
  tryIt: (
    <>
      Press a tab below, or Tab to the row and move with the arrow keys, Home
      and End. Hover turns a tab ink on stone, and focus draws the ring.
    </>
  ),
  states: <TabsStates />,
  usage: {
    prose: (
      <>
        <p>
          Name the row with <Code>label</Code>, which a screen reader reads.
          Each tab has a <Code>value</Code> of its own; the first tab that is
          not disabled starts selected unless you give a{" "}
          <Code>defaultValue</Code>.
        </p>
        <p>
          When your app holds the selection with <Code>value</Code>, the tabs
          show the tab your app chooses: <Code>onValueChange</Code> asks for the
          change, and you apply it. The rule travels to a new tab, and jumps
          there under reduced motion.
        </p>
      </>
    ),
    code: usage,
    label: "Using Tabs",
  },
  props: [
    {
      component: "Tabs",
      props: [
        {
          name: "label",
          type: "string",
          description: "Required. Names the row of tabs for a screen reader.",
        },
        {
          name: "tabs",
          type: "{ value, label, panel, disabled? }[]",
          description: (
            <>
              Required. Each tab in order: its <Code>value</Code>, a string; its{" "}
              <Code>label</Code> and its <Code>panel</Code>, each a ReactNode;
              and whether it is <Code>disabled</Code>.
            </>
          ),
        },
        {
          name: "value",
          type: "string",
          description: "The selected tab's value, when your app holds it.",
        },
        {
          name: "defaultValue",
          type: "string",
          description:
            "The tab selected first, when the tabs hold it. The first tab that is not disabled when not given.",
        },
        {
          name: "onValueChange",
          type: "(value: string) => void",
          description: "Called with a tab's value when a person selects it.",
        },
        {
          name: "className",
          type: "string",
          description: "Classes for the tabs as a whole.",
        },
        {
          name: "classNames",
          type: "{ root, row, list, tab, rule, panel }",
          description: "Classes for each part, each a string.",
        },
      ],
    },
  ],
  keyboard: {
    rows: [
      {
        keys: ["Tab"],
        does: "Moves to the selected tab. From there, moves to the first link or field in its panel, or onto the panel when it has nothing to focus.",
      },
      {
        keys: ["Right arrow", "Left arrow"],
        does: "Moves to the next or previous tab and selects it. A disabled tab is reached but not selected.",
      },
      {
        keys: ["Home", "End"],
        does: "Moves to the first or last tab and selects it.",
      },
    ],
  },
};
