"use client";

import { Button, Checkbox, CheckboxGroup, Stepper } from "bottega-ui";
import { useRef, useState } from "react";

const extras = ["wrap", "card", "note"];

export function StatesDemo() {
  return (
    <CheckboxGroup
      legend="Extras for this order"
      help="Hover, tab, press: every state is drawn on purpose."
      allValues={extras}
      defaultValue={["wrap"]}
    >
      <Checkbox selectsAll label="All three extras" />
      <Checkbox value="wrap" label="Gift wrap" />
      <Checkbox value="card" label="A hand-written card" />
      <Checkbox value="note" label="Leave it with a neighbour" disabled />
    </CheckboxGroup>
  );
}

const steps = ["Cart", "Delivery", "Payment"];

/**
 * Neither button is ever disabled, so keyboard focus never falls to the page:
 * Back on the first step hands focus to Next, and Next on the last step
 * starts again.
 */
export function MotionDemo() {
  const [current, setCurrent] = useState(1);
  const next = useRef<HTMLButtonElement>(null);
  const last = current === steps.length - 1;

  return (
    <div className="grid gap-6">
      <Stepper steps={steps} current={current} label="Checkout progress" />
      <div className="flex gap-3">
        <Button
          onClick={() => {
            if (current === 0) {
              next.current?.focus();
              return;
            }
            setCurrent(current - 1);
          }}
        >
          Back
        </Button>
        <Button
          ref={next}
          variant="primary"
          forward={!last}
          onClick={() => {
            setCurrent(last ? 0 : current + 1);
          }}
        >
          {last ? "Start again" : "Next step"}
        </Button>
      </div>
    </div>
  );
}

export function ForwardDemo() {
  const [placing, setPlacing] = useState(false);

  return (
    <div className="grid justify-items-start gap-4">
      <Button
        variant="primary"
        forward={!placing}
        loading={placing}
        onClick={() => {
          setPlacing(true);
          window.setTimeout(() => {
            setPlacing(false);
          }, 2400);
        }}
      >
        {placing ? "Continuing to payment" : "Continue to payment"}
      </Button>
      <p className="text-sm leading-5 font-medium text-timetable-grey">
        Tab to it, then press Enter or Space. It stays focused, says it is busy,
        and ignores a second press while it works.
      </p>
    </div>
  );
}
