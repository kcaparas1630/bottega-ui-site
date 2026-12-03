"use client";

import { Button, Field, Select, TextInput } from "bottega-ui";
import { useEffect, useRef, useState } from "react";
import { isEmail } from "../_shared/is-email";
import { type CheckoutProperties, cities } from "./checkout-order";
import { useSettleIn } from "./settle-in";

/** The same checkout drawn with bottega-ui, including its invalid and busy states. */
export default function DesignedCheckout({
  order,
  onChange,
  afterFlip,
}: CheckoutProperties) {
  const checkout = useRef<HTMLFormElement>(null);
  const [showError, setShowError] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(false);
  useSettleIn(checkout, afterFlip);

  useEffect(() => {
    if (!placing) return;
    const done = window.setTimeout(() => {
      setPlacing(false);
      setPlaced(true);
    }, 1600);
    return () => {
      window.clearTimeout(done);
    };
  }, [placing]);

  const emailError =
    showError && !isEmail(order.email)
      ? "Add the full address, like name@example.com"
      : undefined;

  return (
    <form
      ref={checkout}
      noValidate
      className="grid gap-6"
      onSubmit={(event) => {
        event.preventDefault();
        if (placing) return;
        setPlaced(false);
        if (!isEmail(order.email)) {
          setShowError(true);
          checkout.current?.querySelector("input")?.focus();
          return;
        }
        setPlacing(true);
      }}
    >
      <div className="grid gap-x-5 md:grid-cols-3">
        <div data-settle>
          <Field
            label="Email"
            help="For the delivery updates"
            error={emailError}
          >
            <TextInput
              type="email"
              value={order.email}
              onChange={(event) => {
                setPlaced(false);
                onChange({ ...order, email: event.target.value });
              }}
            />
          </Field>
        </div>
        <div data-settle className="hidden md:block">
          <Field label="City" help="Cities we deliver to">
            <Select
              options={cities}
              value={order.city}
              onValueChange={(city) => {
                onChange({ ...order, city: city ?? order.city });
              }}
            />
          </Field>
        </div>
        <div data-settle className="hidden md:block">
          <Field label="Postcode" help="Sets the delivery cost">
            <TextInput
              inputMode="numeric"
              value={order.postcode}
              onChange={(event) => {
                onChange({ ...order, postcode: event.target.value });
              }}
            />
          </Field>
        </div>
      </div>
      <div data-settle className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <Button
          type="submit"
          variant="primary"
          forward={!placing}
          loading={placing}
        >
          {placing ? "Continuing to payment" : "Continue to payment"}
        </Button>
        <p role="status" className="text-sm font-bold text-timetable-grey">
          {placed ? "Done. It is a demo, so nothing was charged." : ""}
        </p>
      </div>
    </form>
  );
}
