"use client";

import { Button, Checkbox, CheckboxGroup, Stepper, Switch } from "bottega-ui";
import { useState } from "react";

const partsOfDay = ["Morning", "Noon", "Night"];
const habits = ["water", "walk", "read"];

export function HabitTracker() {
  const [done, setDone] = useState(["water", "walk"]);
  const [part, setPart] = useState(1);

  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12">
      <div className="grid content-between gap-6">
        <p className="text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.95] font-extrabold tracking-[-0.03em]">
          Good
          <br />
          afternoon,
          <br />
          Ada.
        </p>
        <p className="text-lg leading-snug font-bold">
          <span className="block text-[clamp(2.5rem,4vw,3.5rem)] leading-none font-extrabold text-line-yellow">
            {done.length} of {habits.length}
          </span>
          <span className="text-timetable-grey">done today</span>
        </p>
      </div>
      <div className="grid content-start gap-7">
        <Stepper steps={partsOfDay} current={part} label="Part of the day" />
        <CheckboxGroup
          legend="Today"
          allValues={habits}
          value={done}
          onValueChange={setDone}
        >
          <Checkbox value="water" label="Two litres of water" />
          <Checkbox value="walk" label="A walk outside" />
          <Checkbox value="read" label="Twenty pages" />
        </CheckboxGroup>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Switch label="Remind me at nine" defaultChecked />
          <Button
            variant="primary"
            forward
            onClick={() => {
              setPart((part + 1) % partsOfDay.length);
            }}
          >
            Next part
          </Button>
        </div>
      </div>
    </div>
  );
}
