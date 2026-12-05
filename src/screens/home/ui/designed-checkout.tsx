"use client";

import { Button, Field, Select, TextInput } from "bottega-ui";
import { type SubmitEvent, useRef, useState } from "react";
import { isEmail } from "@/shared/forms";
import { usePretendWork } from "@/shared/pretend-work";
import { type CheckoutProperties, cities } from "../model/checkout-order";

const placingTakes = 1600;

export default function DesignedCheckout({
  order,
  onChange,
}: CheckoutProperties) {
  const checkout = useRef<HTMLFormElement>(null);
  const [triedToPlace, setTriedToPlace] = useState(false);
  const placing = usePretendWork(placingTakes);

  const emailError =
    triedToPlace && !isEmail(order.email)
      ? "Add the full address, like name@example.com"
      : undefined;

  const place = (event: SubmitEvent) => {
    event.preventDefault();

    if (placing.working) return;

    if (!isEmail(order.email)) {
      placing.reset();
      setTriedToPlace(true);
      checkout.current?.querySelector("input")?.focus();

      return;
    }

    placing.start();
  };

  return (
    <form ref={checkout} noValidate className="grid gap-6" onSubmit={place}>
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
                placing.reset();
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
          forward={!placing.working}
          loading={placing.working}
        >
          {placing.working ? "Continuing to payment" : "Continue to payment"}
        </Button>
        <p role="status" className="text-sm font-bold text-timetable-grey">
          {placing.progress === "finished"
            ? "Done. It is a demo, so nothing was charged."
            : ""}
        </p>
      </div>
    </form>
  );
}
