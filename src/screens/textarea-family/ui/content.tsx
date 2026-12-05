import { Code } from "@/shared/rich-text";
import {
  type FamilyContent,
  goesInsideAField,
} from "@/widgets/documentation-page";
import { TextareaStates } from "./textarea-specimens";

const usage = `"use client";

import { Field, Textarea } from "bottega-ui";

export function DeliveryNote() {
  return (
    <Field label="Delivery note" help="Where to leave the parcel">
      <Textarea name="note" characterLimit={500} />
    </Field>
  );
}`;

export const textareaFamily: FamilyContent = {
  slug: "textarea",
  intro: (
    <>
      <p>
        A textarea takes an answer that runs over several lines. It grows as a
        person types, up to a limit, and can show a count of the characters
        against a limit you set.
      </p>
      {goesInsideAField}
    </>
  ),
  tryIt: (
    <>
      Click or Tab into any textarea below and type: they are live, and the
      counts follow what you type.
    </>
  ),
  states: <TextareaStates />,
  usage: {
    prose: (
      <p>
        Set <Code>characterLimit</Code> to show a count. A person can type past
        it, so nothing they write is cut off; the count turns red and your
        validation decides what to do.
      </p>
    ),
    code: usage,
    label: "Using Textarea inside a Field",
  },
  props: [
    {
      component: "Textarea",
      note: (
        <>
          Textarea also takes every prop of a <Code>&lt;textarea&gt;</Code>{" "}
          element, including <Code>ref</Code>.
        </>
      ),
      props: [
        {
          name: "rows",
          type: "number",
          description: "How many lines it starts at. 3 when left out.",
        },
        {
          name: "maxRows",
          type: "number",
          description:
            "How many lines it grows to before it scrolls. 8 when left out.",
        },
        {
          name: "characterLimit",
          type: "number",
          description:
            "Shows a count such as “48 of 120” under it. A person can type past it; the count then turns red.",
        },
        {
          name: "countName",
          type: "(length: number, limit: number) => string",
          description: "Words for the count, in your language.",
        },
        {
          name: "remainingName",
          type: "(remaining: number) => string",
          description:
            "Words for the announcement near or past the limit, such as “12 characters left”. Remaining is negative past the limit.",
        },
        {
          name: "countClassName",
          type: "string",
          description: "Classes for the count.",
        },
      ],
    },
  ],
  keyboard: {
    rows: [
      {
        keys: ["Tab", "Shift+Tab"],
        does: "Moves into and out of the textarea. A disabled one is skipped.",
      },
      {
        keys: ["Enter"],
        does: "Starts a new line instead of submitting the form.",
      },
    ],
  },
};
