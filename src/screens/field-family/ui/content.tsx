import { Code } from "@/shared/rich-text";
import { type FamilyContent } from "@/widgets/documentation-page";
import { TextInputStates } from "./text-input-specimens";

const usage = `"use client";

import { Field, TextInput } from "bottega-ui";

export function PostcodeField({ postcodeError }: { postcodeError?: string }) {
  return (
    <Field label="Postcode" help="Sets the delivery cost" error={postcodeError}>
      <TextInput name="postcode" inputMode="numeric" />
    </Field>
  );
}`;

export const fieldFamily: FamilyContent = {
  slug: "field",
  intro: (
    <>
      <p>
        A field is a label, one control, its help text and its error. Field
        holds them together; TextInput, Textarea and Select are the controls
        that go inside it. The control takes its name from the label, its
        description from the help and the error, and its disabled and invalid
        state from the field.
      </p>
      <p>
        This page shows Field with TextInput, for a short answer. Textarea, for
        an answer over several lines, and Select, to choose from a fixed list,
        have pages of their own.
      </p>
    </>
  ),
  tryIt: (
    <>
      Click or Tab into any field below to see its focus ring, and type into
      them: they are live.
    </>
  ),
  states: <TextInputStates />,
  usage: {
    prose: (
      <>
        <p>
          Pass <Code>error</Code> when your validation finds a problem, and
          leave it out when there is none. Inside a form, a submit that finds a
          field invalid shakes its control once and moves focus to the first
          invalid field; a submit that finds an earlier error corrected shows
          the done mark beside the help. Under reduced motion nothing shakes.
        </p>
        <p>
          Fields stacked in a container keep space between them, and the last
          keeps none below it. If your screen pins actions to its bottom edge,
          set <Code>--field-clearance</Code> to their height so a field reached
          with Tab stays clear of them.
        </p>
      </>
    ),
    code: usage,
    label: "Using Field with TextInput",
  },
  props: [
    {
      component: "Field",
      props: [
        {
          name: "label",
          type: "ReactNode",
          description: "Required. Names the control inside.",
        },
        {
          name: "help",
          type: "ReactNode",
          description:
            "Help shown under the control, which describes it. It stays visible while the field is invalid.",
        },
        {
          name: "error",
          type: "ReactNode",
          description:
            "Makes the field invalid and shows the message under the help.",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Disables the control inside.",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "Required. One TextInput, Textarea or Select.",
        },
        {
          name: "className",
          type: "string",
          description: "Classes for the field as a whole.",
        },
        {
          name: "labelClassName",
          type: "string",
          description: "Classes for the label.",
        },
        {
          name: "helpClassName",
          type: "string",
          description: "Classes for the help row.",
        },
        {
          name: "errorClassName",
          type: "string",
          description: "Classes for the error row.",
        },
      ],
    },
    {
      component: "TextInput",
      note: (
        <>
          TextInput takes every prop of an <Code>&lt;input&gt;</Code> element,
          such as <Code>name</Code>, <Code>value</Code>, <Code>onChange</Code>,{" "}
          <Code>inputMode</Code> and <Code>className</Code>. It has no props of
          its own.
        </>
      ),
      props: [
        {
          name: "className",
          type: "string",
          description: "Classes that win over the package's own.",
        },
      ],
    },
  ],
  keyboard: {
    rows: [
      {
        keys: ["Tab", "Shift+Tab"],
        does: "Moves into and out of the control. A disabled one is skipped.",
      },
    ],
  },
};
