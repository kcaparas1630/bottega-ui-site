"use client";

import {
  Button,
  Checkbox,
  CheckboxGroup,
  List,
  ListRow,
  Stepper,
} from "bottega-ui";
import { useState } from "react";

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

export function MotionDemo() {
  const [current, setCurrent] = useState(1);

  return (
    <div className="grid gap-6">
      <Stepper steps={steps} current={current} label="Checkout progress" />
      <div className="flex gap-3">
        <Button
          disabled={current === 0}
          onClick={() => {
            setCurrent(current - 1);
          }}
        >
          Back
        </Button>
        <Button
          variant="primary"
          forward
          disabled={current === steps.length - 1}
          onClick={() => {
            setCurrent(current + 1);
          }}
        >
          Next step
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

export function Receipts({
  receipts,
}: {
  receipts: readonly { title: string; detail: string; value: string }[];
}) {
  return (
    <List label="Receipts" empty="No receipts yet">
      {receipts.map((receipt) => (
        <ListRow
          key={receipt.title}
          title={receipt.title}
          detail={receipt.detail}
          value={receipt.value}
        />
      ))}
    </List>
  );
}
