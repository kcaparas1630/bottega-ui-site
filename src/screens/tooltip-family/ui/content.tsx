import { Code } from "@/shared/rich-text";
import { type FamilyContent } from "@/widgets/documentation-page";
import { TooltipStates } from "./tooltip-specimens";

const usage = `import { Tooltip } from "bottega-ui";

export function DeliveryFee() {
  return (
    <p>
      Delivery fee
      <Tooltip title="Delivery fee" triggerName="About the delivery fee">
        Free on orders above €50.
      </Tooltip>
    </p>
  );
}`;

export const tooltipFamily: FamilyContent = {
  slug: "tooltip",
  intro: (
    <>
      <p>
        A tooltip is a short note behind a question mark, placed beside the
        thing it explains: a field label, a table header or a word in a
        sentence. A click or tap opens it, so it works on a phone. Pointing at
        it opens nothing.
      </p>
      <p>
        It opens below the question mark, or above when there is no room below,
        lined up from its start or end corner with its arrow on the question
        mark. On a screen too narrow for either corner, it fills the width less
        16px each side.
      </p>
    </>
  ),
  tryIt: (
    <>
      Point at, Tab to and press either question mark below. Hover sinks it to
      Stone Ground and focus draws the ring. A press outside, the question mark
      again, the close button or Escape closes the note.
    </>
  ),
  states: <TooltipStates />,
  usage: {
    prose: (
      <>
        <p>
          The <Code>title</Code> heads the note and names the question mark,
          which a screen reader hears as &ldquo;About&rdquo; and the title. Pass{" "}
          <Code>triggerName</Code> when that reads badly. The note itself is the
          children, which describe it.
        </p>
        <p>
          In running text, pass <Code>inline</Code> so the question mark keeps a
          24px target. When the note closes, focus returns to the question mark.
          It fades in, and appears without motion under reduced motion.
        </p>
      </>
    ),
    code: usage,
    label: "Using Tooltip",
  },
  props: [
    {
      component: "Tooltip",
      props: [
        {
          name: "title",
          type: "string",
          description:
            "Required. Heads the note and names the question mark after it.",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "Required. The note, which describes it.",
        },
        {
          name: "inline",
          type: "boolean",
          description:
            "For a question mark in running text: its target stays at 24px so it does not cover the lines around it.",
        },
        {
          name: "triggerName",
          type: "string",
          description:
            "What a screen reader calls the question mark. About and the title when not given.",
        },
        {
          name: "closeName",
          type: "string",
          description:
            "What a screen reader calls the close button. Close when not given.",
        },
        {
          name: "open",
          type: "boolean",
          description: "Whether it is open, when your app holds it.",
        },
        {
          name: "defaultOpen",
          type: "boolean",
          description: "Whether it starts open, when the tooltip holds it.",
        },
        {
          name: "onOpenChange",
          type: "(open: boolean) => void",
          description: "Called when it opens or closes.",
        },
        {
          name: "className",
          type: "string",
          description: "Classes for the note's panel.",
        },
        {
          name: "classNames",
          type: "{ trigger, positioner, popup, arrow, title, close, description }",
          description: "Classes for each part, each a string.",
        },
      ],
    },
  ],
  keyboard: {
    rows: [
      { keys: ["Tab"], does: "Moves to the question mark." },
      {
        keys: ["Enter", "Space"],
        does: "On the question mark, opens the note and puts focus on its close button. On the close button, closes it.",
      },
      {
        keys: ["Escape"],
        does: "Closes it and returns focus to the question mark.",
      },
    ],
  },
};
