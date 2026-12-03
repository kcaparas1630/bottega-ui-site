"use client";

import { Checkbox, CheckboxGroup } from "bottega-ui";
import { Specimen, Specimens } from "../_family/doc-parts";

const weekdays = ["monday", "tuesday", "wednesday"];

function DeliveryDays({
  error,
  disabled,
  chosen,
}: {
  error?: string;
  disabled?: boolean;
  chosen: string[];
}) {
  return (
    <CheckboxGroup
      legend="Delivery days"
      help="We deliver between 9 and 6"
      error={error}
      disabled={disabled}
      allValues={weekdays}
      defaultValue={chosen}
    >
      <Checkbox selectsAll label="Every weekday" />
      <Checkbox value="monday" label="Monday" />
      <Checkbox value="tuesday" label="Tuesday" />
      <Checkbox value="wednesday" label="Wednesday" />
    </CheckboxGroup>
  );
}

export function CheckboxStates() {
  return (
    <Specimens>
      <Specimen
        level={4}
        name="Unchecked"
        note="A 24px square with a 2px ink edge. The whole row, label included, is the target."
      >
        <Checkbox label="Gift wrap" />
      </Specimen>
      <Specimen
        level={4}
        name="Checked"
        note="Fills with ink and carries the white check. Check the one above to see the check settle in."
      >
        <Checkbox label="Gift wrap" defaultChecked />
      </Specimen>
      <Specimen
        level={4}
        name="Mixed"
        note="Stands for a group when some, but not all, of it is checked: a white dash on ink, heard as partly checked."
      >
        <Checkbox label="All three extras" mixed />
      </Specimen>
      <Specimen
        level={4}
        name="With help"
        note="The help describes the checkbox."
      >
        <Checkbox label="Gift wrap" help="Brown paper and string, no plastic" />
      </Specimen>
      <Specimen
        level={4}
        name="Invalid"
        note="The box takes the red edge, and the error sits below with its warning triangle."
      >
        <Checkbox
          label="I accept the delivery terms"
          error="Accept the terms to place the order"
        />
      </Specimen>
      <Specimen
        level={4}
        name="Disabled"
        note="Unchecked, checked and mixed. Tab skips them and they cannot be checked."
      >
        <div className="grid gap-3">
          <Checkbox label="Gift wrap" disabled />
          <Checkbox label="A hand-written card" defaultChecked disabled />
          <Checkbox label="All three extras" mixed disabled />
        </div>
      </Specimen>
    </Specimens>
  );
}

export function CheckboxGroupStates() {
  return (
    <Specimens>
      <Specimen
        level={4}
        name="Some chosen"
        note="Every weekday selects all: it is mixed while some days are checked, checked when all are, and checks or unchecks every day when pressed. Try it."
      >
        <DeliveryDays chosen={["monday", "wednesday"]} />
      </Specimen>
      <Specimen
        level={4}
        name="With an error"
        note="The group is described by its error, and each checkbox in it is marked invalid."
      >
        <DeliveryDays chosen={[]} error="Choose at least one day" />
      </Specimen>
      <Specimen
        level={4}
        name="Disabled"
        note="Disabling the group disables every checkbox in it and greys their labels."
      >
        <DeliveryDays chosen={["monday", "wednesday"]} disabled />
      </Specimen>
    </Specimens>
  );
}
