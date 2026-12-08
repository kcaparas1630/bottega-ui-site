"use client";

import { Tabs, type TabsTab } from "bottega-ui";
import { Specimen, Specimens } from "@/shared/specimen";

const details: TabsTab = {
  value: "details",
  label: "Details",
  panel: <p>Washed linen in oat, with a brass buckle and one deep pocket.</p>,
};

const sizing: TabsTab = {
  value: "sizing",
  label: "Sizing",
  panel: <p>One size, with ties long enough to wrap and knot at the front.</p>,
};

const delivery: TabsTab = {
  value: "delivery",
  label: "Delivery",
  panel: <p>Leaves the workshop the same day when ordered before 2pm.</p>,
};

const giftWrap: TabsTab = {
  value: "gift-wrap",
  label: "Gift wrap",
  panel: <p>Brown paper and string, no plastic.</p>,
  disabled: true,
};

const care: TabsTab = {
  value: "care",
  label: "Care instructions",
  panel: <p>Wash cold and dry flat. It softens with every wash.</p>,
};

export function TabsStates() {
  return (
    <Specimens>
      <Specimen
        name="Resting"
        note="The tabs sit on a 2px ink line. The selected tab is ink and carries the 5px ink rule; the others are Timetable Grey. Choose another tab to watch the rule travel to it."
      >
        <Tabs
          label="About the linen apron"
          tabs={[details, sizing, delivery]}
        />
      </Specimen>
      <Specimen
        name="With a disabled tab"
        width="wide"
        note="Gift wrap is Disabled Border grey and struck through. The arrow keys reach it without selecting it, and pressing it does nothing."
      >
        <Tabs
          label="About the linen apron"
          tabs={[details, sizing, giftWrap, delivery]}
        />
      </Specimen>
      <Specimen
        name="Wider than its space"
        note="The row scrolls sideways and fades at the edge it continues past, while the line under it stays whole. Scroll it to its end and the fade moves to the start."
      >
        <Tabs
          label="About the linen apron"
          tabs={[details, sizing, giftWrap, delivery, care]}
        />
      </Specimen>
    </Specimens>
  );
}
