"use client";

import { Button, Field, TextInput, Textarea } from "bottega-ui";
import dynamic from "next/dynamic";
import { useState } from "react";
import { Specimen, Specimens } from "../_family/doc-parts";

/* The select brings a positioned list with it, so it loads on its own. */
const SelectStates = dynamic(
  () => import("./select-specimens").then((module) => module.SelectStates),
  { ssr: false },
);

const note = "Ring twice and leave the parcel with the porter.";

function isPostcode(value: string) {
  return /^\d{5}$/.test(value);
}

function CheckedPostcode() {
  const [postcode, setPostcode] = useState("28O04");
  const [error, setError] = useState<string>();

  return (
    <form
      noValidate
      className="grid justify-items-start gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setError(
          isPostcode(postcode)
            ? undefined
            : "Use the five digits of the postcode",
        );
      }}
    >
      <div className="w-full">
        <Field label="Postcode" help="Sets the delivery cost" error={error}>
          <TextInput
            value={postcode}
            inputMode="numeric"
            onChange={(event) => {
              setPostcode(event.target.value);
            }}
          />
        </Field>
      </div>
      <Button type="submit">Check postcode</Button>
    </form>
  );
}

export function TextInputStates() {
  return (
    <Specimens>
      <Specimen
        level={4}
        name="At rest"
        note="The label sits above at weight 700, the help below. Click or Tab into it to see its focus ring."
      >
        <Field label="Postcode" help="Sets the delivery cost">
          <TextInput defaultValue="28004" />
        </Field>
      </Specimen>
      <Specimen
        level={4}
        name="Invalid"
        note="A 3px red border, a warning triangle and a bold message. The help stays, and the error takes its own row below it."
      >
        <Field
          label="Postcode"
          help="Sets the delivery cost"
          error="Use the five digits of the postcode"
        >
          <TextInput defaultValue="28O04" />
        </Field>
      </Specimen>
      <Specimen
        level={4}
        name="Disabled"
        note="Grey fill and border. Tab skips it and it cannot be typed into."
      >
        <Field
          label="Postcode"
          help="Locked while the order is placed"
          disabled
        >
          <TextInput defaultValue="28004" />
        </Field>
      </Specimen>
      <Specimen
        level={4}
        name="Failed, then corrected"
        note="The postcode holds a letter O. Press Check postcode: the input shakes once, takes focus and shows the error. Change the O to a zero and check again: the error goes and the done mark settles in beside the help."
      >
        <CheckedPostcode />
      </Specimen>
    </Specimens>
  );
}

export function TextareaStates() {
  return (
    <Specimens>
      <Specimen
        level={4}
        name="Holding a short note"
        note="It starts three lines tall. Type into it: it grows with the text up to eight lines, then scrolls."
      >
        <Field label="Delivery note" help="Where to leave the parcel">
          <Textarea defaultValue={note} />
        </Field>
      </Specimen>
      <Specimen
        level={4}
        name="Counting"
        note="With a character limit it shows how many characters it holds out of the limit. Near the limit it announces how many are left once typing pauses."
      >
        <Field label="Delivery note" help="Where to leave the parcel">
          <Textarea defaultValue={note} characterLimit={120} />
        </Field>
      </Specimen>
      <Specimen
        level={4}
        name="Past its limit"
        note="The limit is advice, not a wall: a person can type past it, and the count turns red. Your validation decides whether the form accepts it."
      >
        <Field label="Delivery note" help="Where to leave the parcel">
          <Textarea defaultValue={note} characterLimit={30} />
        </Field>
      </Specimen>
      <Specimen
        level={4}
        name="Invalid"
        note="The same edge and message as a text input."
      >
        <Field
          label="Delivery note"
          help="Where to leave the parcel"
          error="Keep the note to 30 characters"
        >
          <Textarea defaultValue={note} characterLimit={30} />
        </Field>
      </Specimen>
      <Specimen level={4} name="Disabled">
        <Field
          label="Delivery note"
          help="Locked while the order is placed"
          disabled
        >
          <Textarea defaultValue={note} characterLimit={120} />
        </Field>
      </Specimen>
      <Specimen
        level={4}
        name="Showing a placeholder"
        note="A placeholder is an example, never the label."
      >
        <Field label="Delivery note" help="Where to leave the parcel">
          <Textarea placeholder="For example, leave it with the porter" />
        </Field>
      </Specimen>
    </Specimens>
  );
}

export function SelectStatesWhenLoaded() {
  return (
    <Specimens>
      <SelectStates />
    </Specimens>
  );
}
