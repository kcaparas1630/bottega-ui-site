"use client";

import { Switch } from "bottega-ui";
import { Specimen, Specimens } from "../_family/doc-parts";

export function SwitchStates() {
  return (
    <Specimens>
      <Specimen
        name="Off"
        note="A short line with two stops: an Ahead Grey line with a 2px ink edge, the thumb at the first stop. Switch it on to watch the thumb travel and arrive."
      >
        <Switch label="Delivery updates by text" />
      </Specimen>
      <Specimen
        name="On"
        note="The line turns ink and the thumb sits at the second stop."
      >
        <Switch label="Delivery updates by text" defaultChecked />
      </Specimen>
      <Specimen name="With help" note="The help describes the switch.">
        <Switch
          label="Delivery updates by text"
          help="We send one text a day, between 8 and 8"
        />
      </Specimen>
      <Specimen
        name="Disabled"
        note="Off and on. Grey fill and border, a grey label. Tab skips them and they cannot be switched."
      >
        <div className="grid gap-3">
          <Switch label="Delivery updates by text" disabled />
          <Switch label="Delivery updates by email" defaultChecked disabled />
        </div>
      </Specimen>
      <Specimen
        name="Given a long label"
        note="The label wraps beside the line and keeps saying what is switched on."
      >
        <Switch
          label="Send a text when the courier is one stop away from the door"
          defaultChecked
        />
      </Specimen>
    </Specimens>
  );
}
