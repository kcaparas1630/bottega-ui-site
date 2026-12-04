"use client";

import { Button, Field, Select, TextInput } from "bottega-ui";
import { type SubmitEvent, useEffect, useRef, useState } from "react";
import { isEmail } from "@/shared/lib";
import { type CheckoutProperties, cities } from "../model/checkout-order";

type Progress = "filling" | "placing" | "placed";

const placingTakes = 1600;

export default function DesignedCheckout({
  order,
  onChange,
}: CheckoutProperties) {
  const checkout = useRef<HTMLFormElement>(null);
  const [progress, setProgress] = useState<Progress>("filling");
  const [triedToPlace, setTriedToPlace] = useState(false);
  const placing = progress === "placing";

  useEffect(() => {
    if (!placing) return;

    const placed = window.setTimeout(() => {
      setProgress("placed");
    }, placingTakes);

    return () => {
      window.clearTimeout(placed);
    };
  }, [placing]);

  const emailError =
    triedToPlace && !isEmail(order.email)
      ? "Add the full address, like name@example.com"
      : undefined;

  const place = (event: SubmitEvent) => {
    event.preventDefault();

    if (placing) return;

    if (!isEmail(order.email)) {
      setProgress("filling");
      setTriedToPlace(true);
      checkout.current?.querySelector("input")?.focus();

      return;
    }

    setProgress("placing");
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
                if (!placing) setProgress("filling");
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
          {progress === "placed"
            ? "Done. It is a demo, so nothing was charged."
            : ""}
        </p>
      </div>
    </form>
  );
}
