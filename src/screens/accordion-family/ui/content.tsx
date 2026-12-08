import { Code } from "@/shared/rich-text";
import { type FamilyContent } from "@/widgets/documentation-page";
import { AccordionStates } from "./accordion-specimens";

const usage = `import { Accordion, AccordionItem } from "bottega-ui";

export function DeliveryQuestions() {
  return (
    <Accordion headingLevel={2}>
      <AccordionItem value="arrival" title="When will my order arrive?">
        Orders placed before 14:00 leave the same day.
      </AccordionItem>
      <AccordionItem value="address" title="Can I change my address?">
        Yes, until the order leaves.
      </AccordionItem>
      <AccordionItem value="gift-wrap" title="Gift wrapping" disabled>
        Not available on this order.
      </AccordionItem>
    </Accordion>
  );
}`;

export const accordionFamily: FamilyContent = {
  slug: "accordion",
  intro: (
    <>
      <p>
        An accordion is a stack of titles that each open a panel beneath them,
        such as the questions on a delivery page. One panel is open at a time
        unless you allow several.
      </p>
      <p>
        AccordionItem is one title and its panel. Each title is a heading
        holding a button, so the titles sit in the page&apos;s outline.
      </p>
    </>
  ),
  tryIt: (
    <>
      Press or Tab to any title below, then open and close its panel with Enter
      or Space.
    </>
  ),
  states: <AccordionStates />,
  usage: {
    prose: (
      <>
        <p>
          Give each <Code>AccordionItem</Code> a <Code>value</Code> that is
          unique in its accordion. Set <Code>headingLevel</Code> to one below
          the heading the accordion sits under: it is 3 when left out, and the
          titles on this page are 4, under each state&apos;s heading.
        </p>
        <p>
          Name the items open at the start with <Code>defaultValue</Code>, or
          hold them in your app with <Code>value</Code> and{" "}
          <Code>onValueChange</Code>. A closed panel stays in the page out of
          sight, so its words are in the server&apos;s HTML and find-in-page
          opens the item that holds a match.
        </p>
        <p>
          A panel opens to its height and closes faster than it opened, and
          appears without motion under reduced motion.
        </p>
      </>
    ),
    code: usage,
    label: "Using Accordion and AccordionItem",
  },
  props: [
    {
      component: "Accordion",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "Required. The AccordionItem rows.",
        },
        {
          name: "multiple",
          type: "boolean",
          description:
            "Lets several panels stay open. When left out, opening one closes the one that was open.",
        },
        {
          name: "headingLevel",
          type: "2 | 3 | 4 | 5 | 6",
          description: "The heading level of every title. 3 when left out.",
        },
        {
          name: "value",
          type: "string[]",
          description:
            "The values of the open items, when your app holds them.",
        },
        {
          name: "defaultValue",
          type: "string[]",
          description:
            "The values of the items open at the start, when the accordion holds them.",
        },
        {
          name: "onValueChange",
          type: "(value: string[]) => void",
          description:
            "Called with the values of the open items after a title is pressed.",
        },
        {
          name: "className",
          type: "string",
          description: "Classes for the accordion.",
        },
      ],
    },
    {
      component: "AccordionItem",
      props: [
        {
          name: "value",
          type: "string",
          description: "Required. Names the item in value and defaultValue.",
        },
        {
          name: "title",
          type: "ReactNode",
          description:
            "Required. The words on the title, which also name its open panel.",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "Required. What the panel holds.",
        },
        {
          name: "disabled",
          type: "boolean",
          description:
            "Greys and strikes through the title, takes it out of the Tab order and stops it opening.",
        },
        {
          name: "className",
          type: "string",
          description: "Classes for the item.",
        },
        {
          name: "classNames",
          type: "{ item, titleHeading, title, titleText, arrow, panel, content }",
          description: "Classes for each part, each a string.",
        },
      ],
    },
  ],
  keyboard: {
    rows: [
      {
        keys: ["Tab"],
        does: "Moves to the next title, skipping a disabled one. From the last title it moves past the closed panels to what follows the accordion.",
      },
      {
        keys: ["Enter", "Space"],
        does: "Opens the focused title's panel, or closes it when it is open.",
      },
    ],
  },
};
