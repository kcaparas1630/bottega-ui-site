"use client";

import {
  Button,
  Field,
  Radio,
  RadioGroup,
  Select,
  TextInput,
} from "bottega-ui";
import { useState } from "react";

const guests = [
  { value: "2", label: "Two" },
  { value: "4", label: "Four" },
  { value: "6", label: "Six" },
];

export function TableBooking() {
  const [party, setParty] = useState("2");
  const [held, setHeld] = useState(false);

  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12">
      <div className="grid content-between gap-6">
        <p className="text-[clamp(2.75rem,5.4vw,4.75rem)] leading-[0.95] font-medium tracking-[-0.03em] italic">
          Dinner,
          <br />
          Thursday.
        </p>
        <p className="max-w-[18rem] border-t-2 border-ink-edge pt-4 text-base leading-relaxed text-timetable-grey">
          Maison Verte, 14 rue des Carmes. Four courses, one sitting, no menu
          until you sit down.
        </p>
      </div>
      <form
        className="grid content-start gap-5"
        onSubmit={(event) => {
          event.preventDefault();
          setHeld(true);
        }}
      >
        <div className="grid gap-x-5 gap-y-1 sm:grid-cols-2">
          <Field label="Name" help="For the table">
            <TextInput defaultValue="Odile Brandt" />
          </Field>
          <Field label="Guests" help="Up to six">
            <Select
              options={guests}
              value={party}
              onValueChange={(next) => {
                setParty(next ?? party);
              }}
            />
          </Field>
        </div>
        <RadioGroup legend="Sitting" defaultValue="2030">
          <Radio value="1900" label="19:00, two tables left" />
          <Radio value="2030" label="20:30, by the window" />
        </RadioGroup>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Button type="submit" variant="primary" forward={!held}>
            {held ? "Table held" : "Reserve the table"}
          </Button>
          <p role="status" className="text-base font-bold text-timetable-grey">
            {held ? "We will keep it for ten minutes." : ""}
          </p>
        </div>
      </form>
    </div>
  );
}
