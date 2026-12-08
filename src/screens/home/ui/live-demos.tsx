"use client";

import {
  Button,
  Checkbox,
  CheckboxGroup,
  Combobox,
  Field,
  Stepper,
} from "bottega-ui";
import { useRef, useState } from "react";
import { usePretendWork } from "@/shared/pretend-work";

const extras = ["wrap", "card", "note"];

const steps = ["Cart", "Delivery", "Payment"];

export function StatesDemo() {
  return (
    <CheckboxGroup
      legend="Extras for this order"
      help="Hover, tab and press to see them."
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

export function MotionDemo() {
  const [current, setCurrent] = useState(1);
  const next = useRef<HTMLButtonElement>(null);
  const onFirstStep = current === 0;
  const onLastStep = current === steps.length - 1;

  const goBack = () => {
    if (onFirstStep) {
      next.current?.focus();

      return;
    }

    setCurrent(current - 1);
  };

  const goForward = () => {
    setCurrent(onLastStep ? 0 : current + 1);
  };

  return (
    <div className="grid gap-6">
      <Stepper steps={steps} current={current} label="Checkout progress" />
      <div className="flex gap-3">
        <Button onClick={goBack}>Back</Button>
        <Button
          ref={next}
          variant="primary"
          forward={!onLastStep}
          onClick={goForward}
        >
          {onLastStep ? "Start again" : "Next step"}
        </Button>
      </div>
    </div>
  );
}

export function ForwardDemo() {
  const { working: placing, start: place } = usePretendWork(2400);

  return (
    <div className="grid justify-items-start gap-4">
      <Button
        variant="primary"
        forward={!placing}
        loading={placing}
        onClick={place}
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

// PROTOTYPE: the keyboard stop.
const countries = [
  { value: "es", label: "Spain" },
  { value: "pl", label: "Poland" },
  { value: "pt", label: "Portugal" },
  { value: "sg", label: "Singapore" },
  { value: "ie", label: "Ireland" },
  { value: "cw", label: "Curaçao" },
  { value: "ci", label: "Côte d’Ivoire" },
];

export function KeyboardDemo() {
  return (
    <Field label="Country" help="Where we ship your order">
      <Combobox
        placeholder="Search countries"
        options={countries}
        noMatches='No country matches "{query}"'
      />
    </Field>
  );
}
