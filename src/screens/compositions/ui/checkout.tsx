"use client";

import { Button, Stepper } from "bottega-ui";
import { type SubmitEvent, useRef, useState } from "react";
import { useFocusFirstInvalid } from "@/shared/forms";
import { usePretendWork } from "@/shared/pretend-work";
import {
  checkoutSteps,
  type Delivery,
  deliveryProblems,
  firstCart,
  firstDelivery,
  type Item,
  orderTotals,
  type Speed,
  speedOf,
} from "../model/checkout-order";
import { hasProblems } from "../model/has-problems";
import { CartStep } from "./cart-step";
import { DeliveryChoices } from "./delivery-choices";
import { DeliveryFields } from "./delivery-fields";
import { OrderSummary } from "./order-summary";
import { PaymentStop } from "./payment-stop";

const cartStep = 0;
const deliveryStep = 1;
const paymentStep = 2;
const continuingTakes = 1400;

export default function Checkout() {
  const [current, setCurrent] = useState(cartStep);
  const [reached, setReached] = useState(cartStep);
  const [cart, setCart] = useState(firstCart);
  const [delivery, setDelivery] = useState(firstDelivery);
  const [speed, setSpeed] = useState<Speed>("standard");
  const [gifts, setGifts] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const focusFirstInvalid = useFocusFirstInvalid(form);

  const goTo = (step: number) => {
    setCurrent(step);
    setReached((furthest) => Math.max(furthest, step));
  };

  const continuing = usePretendWork(continuingTakes, () => {
    goTo(paymentStep);
  });

  const problems = deliveryProblems(delivery);
  const shown = submitted ? problems : {};
  const totals = orderTotals(cart, speed, gifts);

  const remove = (item: Item) => {
    const left = cart.filter((other) => other.id !== item.id);
    setCart(left);

    if (left.length === 0) setReached(cartStep);
  };

  const edit = (change: Partial<Delivery>) => {
    setDelivery((previous) => ({ ...previous, ...change }));
  };

  const continueToPayment = (event: SubmitEvent) => {
    event.preventDefault();

    if (continuing.working) return;

    setSubmitted(true);

    if (hasProblems(problems)) {
      focusFirstInvalid();

      return;
    }

    continuing.start();
  };

  return (
    <div className="grid gap-10">
      <Stepper
        label="Checkout"
        steps={checkoutSteps}
        current={current}
        reached={reached}
        onReturn={(index) => {
          if (!continuing.working) setCurrent(index);
        }}
      />

      {current === cartStep && (
        <CartStep
          cart={cart}
          itemsPence={totals.items}
          onRemove={remove}
          onRestore={() => {
            setCart(firstCart);
          }}
          onContinue={() => {
            goTo(deliveryStep);
          }}
        />
      )}

      {current === deliveryStep && (
        <form
          ref={form}
          noValidate
          className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-14"
          onSubmit={continueToPayment}
        >
          <div className="grid content-start gap-8">
            <DeliveryFields delivery={delivery} shown={shown} onEdit={edit} />
            <DeliveryChoices
              speed={speed}
              gifts={gifts}
              onSpeedChange={setSpeed}
              onGiftsChange={setGifts}
            />
          </div>

          <div className="grid content-start gap-6">
            <OrderSummary
              cart={cart}
              speedName={speedOf(speed)?.name}
              totals={totals}
            />
            <Button
              type="submit"
              variant="primary"
              forward={!continuing.working}
              loading={continuing.working}
              className="w-full"
            >
              {continuing.working
                ? "Continuing to payment"
                : "Continue to payment"}
            </Button>
          </div>
        </form>
      )}

      {current === paymentStep && (
        <PaymentStop delivery={delivery} totalPence={totals.total} />
      )}
    </div>
  );
}
