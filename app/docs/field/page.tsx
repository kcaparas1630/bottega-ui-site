import { CodeBlock } from "../../code-block";
import {
  Code,
  DocSection,
  FamilyPage,
  KeyboardTable,
  PropsTable,
  Prose,
  TryIt,
} from "../_family/doc-parts";
import { familyMetadata } from "@/shared/site-map";
import { TextInputStates } from "./specimens";

export const metadata = familyMetadata("field");

const usage = `"use client";

import { Field, TextInput } from "bottega-ui";

export function PostcodeField({ postcodeError }: { postcodeError?: string }) {
  return (
    <Field label="Postcode" help="Sets the delivery cost" error={postcodeError}>
      <TextInput name="postcode" inputMode="numeric" />
    </Field>
  );
}`;

export default function FieldPage() {
  return (
    <FamilyPage
      slug="field"
      intro={
        <>
          <p>
            A field is a label, one control, its help text and its error. Field
            holds them together; TextInput, Textarea and Select are the controls
            that go inside it. The control takes its name from the label, its
            description from the help and the error, and its disabled and
            invalid state from the field.
          </p>
          <p>
            This page shows Field with TextInput, for a short answer. Textarea,
            for an answer over several lines, and Select, to choose from a fixed
            list, have pages of their own.
          </p>
        </>
      }
    >
      <DocSection id="states" heading="Every state">
        <TryIt>
          Click or Tab into any field below to see its focus ring, and type into
          them: they are live.
        </TryIt>
        <TextInputStates />
      </DocSection>

      <DocSection id="usage" heading="Use it">
        <Prose>
          <p>
            Pass <Code>error</Code> when your validation finds a problem, and
            leave it out when there is none. Inside a form, a submit that finds
            a field invalid shakes its control once and moves focus to the first
            invalid field; a submit that finds an earlier error corrected shows
            the done mark beside the help. Under reduced motion nothing shakes.
          </p>
          <p>
            Fields stacked in a container keep space between them, and the last
            keeps none below it. If your screen pins actions to its bottom edge,
            set <Code>--field-clearance</Code> to their height so a field
            reached with Tab stays clear of them.
          </p>
        </Prose>
        <CodeBlock code={usage} label="Using Field with TextInput" />
      </DocSection>

      <DocSection id="props" heading="Props">
        <PropsTable
          component="Field"
          props={[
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
          ]}
        />
        <PropsTable
          component="TextInput"
          note={
            <>
              TextInput takes every prop of an <Code>&lt;input&gt;</Code>{" "}
              element, such as <Code>name</Code>, <Code>value</Code>,{" "}
              <Code>onChange</Code>, <Code>inputMode</Code> and{" "}
              <Code>className</Code>. It has no props of its own.
            </>
          }
          props={[
            {
              name: "className",
              type: "string",
              description: "Classes that win over the package's own.",
            },
          ]}
        />
      </DocSection>

      <DocSection id="keyboard" heading="Keyboard">
        <KeyboardTable
          rows={[
            {
              keys: ["Tab", "Shift+Tab"],
              does: "Moves into and out of the control. A disabled one is skipped.",
            },
          ]}
        />
      </DocSection>
    </FamilyPage>
  );
}
