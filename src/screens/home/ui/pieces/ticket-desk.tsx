"use client";

import { Button, Radio, RadioGroup, Stepper, Switch } from "bottega-ui";
import { useState } from "react";

const stages = ["Ticket", "Seat", "Pay"];

export function TicketDesk() {
  const [stage, setStage] = useState(0);
  const last = stage === stages.length - 1;

  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12">
      <div className="grid content-between gap-6">
        <p className="text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.9] font-extrabold tracking-[-0.04em]">
          Line 4
          <br />
          to the
          <br />
          harbour.
        </p>
        <p className="w-fit bg-line-yellow px-3 py-1.5 text-lg font-extrabold text-on-yellow">
          Departs 14:32, platform 2
        </p>
      </div>
      <div className="grid content-start gap-6">
        <Stepper steps={stages} current={stage} label="Buying a ticket" />
        <RadioGroup legend="Ticket" defaultValue="single">
          <Radio value="single" label="Single, €3.20" />
          <Radio value="return" label="Return, €5.80" />
        </RadioGroup>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Switch label="Quiet coach" />
          <Button
            variant="primary"
            forward={!last}
            onClick={() => {
              setStage(last ? 0 : stage + 1);
            }}
          >
            {last ? "Start again" : "Continue"}
          </Button>
        </div>
      </div>
    </div>
  );
}
