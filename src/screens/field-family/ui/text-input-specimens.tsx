"use client";

import { Button, Field, TextInput } from "bottega-ui";
import { type SubmitEvent, useState } from "react";
import { isPostcode } from "../model/is-postcode";
import { Specimen, Specimens } from "@/shared/specimen";

function CheckedPostcode() {
  const [postcode, setPostcode] = useState("28O04");
  const [error, setError] = useState<string>();

  const check = (event: SubmitEvent) => {
    event.preventDefault();
    setError(
      isPostcode(postcode) ? undefined : "Use the five digits of the postcode",
    );
  };

  return (
    <form
      noValidate
      className="grid justify-items-start gap-4"
      onSubmit={check}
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
        name="At rest"
        note="The label sits above at weight 700, the help below. Click or Tab into it to see its focus ring."
      >
        <Field label="Postcode" help="Sets the delivery cost">
          <TextInput defaultValue="28004" />
        </Field>
      </Specimen>
      <Specimen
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
        name="Failed, then corrected"
        note="The postcode holds a letter O. Press Check postcode: the input shakes once, takes focus and shows the error. Change the O to a zero and check again: the error goes and the done mark settles in beside the help."
      >
        <CheckedPostcode />
      </Specimen>
    </Specimens>
  );
}
