"use client";

import { Tooltip } from "bottega-ui";
import { Specimen, Specimens } from "@/shared/specimen";

export function TooltipStates() {
  return (
    <Specimens>
      <Specimen
        name="Beside a label"
        note="A 24px Panel White circle with a 2px ink edge, 8px after the label; its target reaches 12px past its edge. Press it: the circle fills with ink, and the note below carries its title in bold, its text in Timetable Grey, a close button and an arrow whose tip sits on the question mark."
      >
        <p>
          Delivery date
          <Tooltip title="Delivery date">
            Orders before 14:00 leave the same day.
          </Tooltip>
        </p>
      </Specimen>
      <Specimen
        name="In running text"
        note="With inline, the target stays at 24px so it does not cover the lines above and below."
      >
        <p>
          Ships with tracked post
          <Tooltip title="Tracked post" inline>
            You get a tracking link by email.
          </Tooltip>{" "}
          to the address below.
        </p>
      </Specimen>
    </Specimens>
  );
}
