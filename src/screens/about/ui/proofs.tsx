"use client";

import { Button, Field, Stepper, Switch, TextInput } from "bottega-ui";
import { useState } from "react";

export function StatesProof() {
  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap gap-3">
        <Button variant="primary" forward>
          Continue
        </Button>
        <Button variant="primary" loading>
          Continuing
        </Button>
        <Button disabled>Unavailable</Button>
      </div>
      <Field label="Email" error="Add the full address, like name@example.com">
        <TextInput type="email" defaultValue="maria@" />
      </Field>
    </div>
  );
}

const steps = ["Basket", "Delivery", "Payment"];

export function MotionProof() {
  const [current, setCurrent] = useState(0);
  const last = current === steps.length - 1;

  const step = () => {
    setCurrent(last ? 0 : current + 1);
  };

  return (
    <div className="grid gap-6">
      <Stepper steps={steps} current={current} label="Checkout progress" />
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button forward={!last} onClick={step}>
          {last ? "Start again" : "Next step"}
        </Button>
        <Switch label="Gift wrap" />
      </div>
    </div>
  );
}
