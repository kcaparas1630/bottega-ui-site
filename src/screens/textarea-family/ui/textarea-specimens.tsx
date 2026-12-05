"use client";

import { Field, Textarea } from "bottega-ui";
import { Specimen, Specimens } from "@/shared/specimen";

const note = "Ring twice and leave the parcel with the porter.";

export function TextareaStates() {
  return (
    <Specimens>
      <Specimen
        name="Holding a short note"
        note="It starts three lines tall. Type into it: it grows with the text up to eight lines, then scrolls."
      >
        <Field label="Delivery note" help="Where to leave the parcel">
          <Textarea defaultValue={note} />
        </Field>
      </Specimen>
      <Specimen
        name="Counting"
        note="With a character limit it shows how many characters it holds out of the limit. Near the limit it announces how many are left once typing pauses."
      >
        <Field label="Delivery note" help="Where to leave the parcel">
          <Textarea defaultValue={note} characterLimit={120} />
        </Field>
      </Specimen>
      <Specimen
        name="Past its limit"
        note="The limit is advice, not a wall: a person can type past it, and the count turns red. Your validation decides whether the form accepts it."
      >
        <Field label="Delivery note" help="Where to leave the parcel">
          <Textarea defaultValue={note} characterLimit={30} />
        </Field>
      </Specimen>
      <Specimen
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
      <Specimen name="Disabled">
        <Field
          label="Delivery note"
          help="Locked while the order is placed"
          disabled
        >
          <Textarea defaultValue={note} characterLimit={120} />
        </Field>
      </Specimen>
      <Specimen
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
