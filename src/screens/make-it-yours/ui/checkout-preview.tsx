"use client";

import {
  Button,
  Checkbox,
  Field,
  Radio,
  RadioGroup,
  Stepper,
  Switch,
  TextInput,
} from "bottega-ui";
import { useState } from "react";

const steps = ["Basket", "Delivery", "Payment"];

export function CheckoutPreview() {
  const [current, setCurrent] = useState(1);
  const last = current === steps.length - 1;

  const goBack = () => {
    setCurrent(Math.max(0, current - 1));
  };

  const goForward = () => {
    setCurrent(last ? 0 : current + 1);
  };

  return (
    <div className="mx-auto grid max-w-2xl gap-8 rounded-panel border-2 border-sign-ink bg-panel-white p-5 md:p-8">
      <Stepper steps={steps} current={current} label="Checkout progress" />
      <div className="grid gap-2">
        <Field label="Email" help="For the delivery updates">
          <TextInput type="email" defaultValue="ada@example.com" />
        </Field>
        <RadioGroup legend="Delivery" defaultValue="standard">
          <Radio
            value="standard"
            label="Standard"
            help="Three to five days, free"
          />
          <Radio value="next-day" label="Next day" help="Order by 8pm, £4.95" />
        </RadioGroup>
      </div>
      <div className="grid gap-1">
        <Checkbox
          label="Gift wrap"
          help="Brown paper, no plastic"
          defaultChecked
        />
        <Switch label="Text me when it is out for delivery" />
      </div>
      <div className="flex flex-wrap gap-3">
        <Button onClick={goBack}>Back</Button>
        <Button variant="primary" forward={!last} onClick={goForward}>
          {last ? "Start again" : "Continue to payment"}
        </Button>
      </div>
    </div>
  );
}
