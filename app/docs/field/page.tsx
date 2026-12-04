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
import { ComponentGroup } from "../_family/component-group";
import { familyMetadata } from "../families";
import {
  SelectStatesWhenLoaded,
  TextareaStates,
  TextInputStates,
} from "./specimens";

export const metadata = familyMetadata("field");

const usage = `"use client";

import { Field, Select, TextInput, Textarea } from "bottega-ui";

const cities = [
  { value: "madrid", label: "Madrid" },
  { value: "sevilla", label: "Sevilla" },
  { value: "bilbao", label: "Bilbao", disabled: true },
];

export function DeliveryFields({ postcodeError }: { postcodeError?: string }) {
  return (
    <>
      <Field label="Postcode" help="Sets the delivery cost" error={postcodeError}>
        <TextInput name="postcode" inputMode="numeric" />
      </Field>
      <Field label="City">
        <Select name="city" placeholder="Choose a city" options={cities} />
      </Field>
      <Field label="Delivery note" help="Where to leave the parcel">
        <Textarea name="note" characterLimit={500} />
      </Field>
    </>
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
            Use TextInput for a short answer, Textarea for one that runs over
            several lines, and Select to choose one option from a fixed list.
          </p>
        </>
      }
    >
      <DocSection id="states" heading="Every state">
        <TryIt>
          Click or Tab into any field below to see its focus ring, and type into
          them: they are live. Hover a select to see it sink to the stone
          ground.
        </TryIt>
        <ComponentGroup component="TextInput">
          <TextInputStates />
        </ComponentGroup>
        <ComponentGroup component="Textarea">
          <TextareaStates />
        </ComponentGroup>
        <ComponentGroup component="Select">
          <SelectStatesWhenLoaded />
        </ComponentGroup>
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
        <CodeBlock code={usage} label="Using Field with its controls" />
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
        <PropsTable
          component="Textarea"
          note={
            <>
              Textarea also takes every prop of a <Code>&lt;textarea&gt;</Code>{" "}
              element, including <Code>ref</Code>.
            </>
          }
          props={[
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
          ]}
        />
        <PropsTable
          component="Select"
          props={[
            {
              name: "options",
              type: "readonly { value: string; label: string; disabled?: boolean }[]",
              description:
                "Required. The options, in order. A disabled option can be reached but not chosen.",
            },
            {
              name: "placeholder",
              type: "ReactNode",
              description: "Shown on the trigger while nothing is chosen.",
            },
            {
              name: "value",
              type: "string | null",
              description:
                "The chosen value, when your app holds it. null shows the placeholder again.",
            },
            {
              name: "defaultValue",
              type: "string | null",
              description:
                "The value chosen at first, when the select holds it.",
            },
            {
              name: "onValueChange",
              type: "(value: string | null) => void",
              description: "Called with the value a person chooses.",
            },
            {
              name: "name",
              type: "string",
              description:
                "Sends the chosen value with its form, or an empty value when nothing is chosen.",
            },
            {
              name: "required",
              type: "boolean",
              description: "Marks a choice as needed.",
            },
            {
              name: "className",
              type: "string",
              description: "Classes for the trigger.",
            },
            {
              name: "classNames",
              type: "{ trigger, value, arrow, positioner, popup, option, optionMark, optionText }",
              description: "Classes for each part, each a string.",
            },
          ]}
        />
      </DocSection>

      <DocSection id="keyboard" heading="Keyboard">
        <KeyboardTable
          rows={[
            {
              keys: ["Tab", "Shift+Tab"],
              does: "Moves into and out of a control. A disabled one is skipped.",
            },
            {
              keys: ["Enter"],
              does: "In a textarea, starts a new line instead of submitting the form.",
            },
            {
              keys: ["Down arrow"],
              does: "On a select, opens its list.",
            },
            {
              keys: ["Up arrow", "Down arrow", "End"],
              does: "In an open list, moves between options, disabled ones included.",
            },
            {
              keys: ["Enter"],
              does: "In an open list, chooses the highlighted option, closes the list and returns focus to the trigger. A disabled option is not chosen.",
            },
            {
              keys: ["Escape"],
              does: "Closes the list without choosing.",
            },
            {
              keys: ["Letters"],
              does: "Typing the first letters of an option in an open list moves to it.",
            },
          ]}
        />
      </DocSection>
    </FamilyPage>
  );
}
