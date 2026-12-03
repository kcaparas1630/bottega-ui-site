"use client";

import {
  Button,
  Checkbox,
  CheckboxGroup,
  Field,
  List,
  ListRow,
  Radio,
  RadioGroup,
  Select,
  Stepper,
  TextInput,
} from "bottega-ui";
import { isEmail } from "../_shared/is-email";
import { useEffect, useRef, useState } from "react";

const steps = ["Cart", "Delivery", "Payment"] as const;

type Item = { id: string; title: string; detail: string; pence: number };

const firstCart: readonly Item[] = [
  {
    id: "notebook",
    title: "Dot grid notebook",
    detail: "A5, 120 pages, quantity 2",
    pence: 2400,
  },
  {
    id: "pen",
    title: "Fineliner, black",
    detail: "0.4mm, quantity 1",
    pence: 350,
  },
  {
    id: "folder",
    title: "Card folder",
    detail: "Recycled board, quantity 1",
    pence: 875,
  },
];

const speeds = [
  {
    value: "standard",
    name: "Standard",
    label: "Standard, free",
    help: "Three to five working days",
    pence: 0,
  },
  {
    value: "express",
    name: "Express",
    label: "Express, £4.95",
    help: "Next working day if ordered by 2pm",
    pence: 495,
  },
  {
    value: "locker",
    name: "Locker",
    label: "Collect from a locker, £1.50",
    help: "We email the locker code on the day",
    pence: 150,
  },
] as const;

type Speed = (typeof speeds)[number]["value"];

const giftWrapPence = 250;

const cities = [
  { value: "Bristol", label: "Bristol" },
  { value: "Leeds", label: "Leeds" },
  { value: "Manchester", label: "Manchester" },
];

type Delivery = {
  name: string;
  email: string;
  address: string;
  city: string | null;
  postcode: string;
};

const firstDelivery: Delivery = {
  name: "Sam Example",
  email: "sam@example.com",
  address: "1 Example Street",
  city: null,
  postcode: "",
};

function price(pence: number) {
  return `£${(pence / 100).toFixed(2)}`;
}

function problems(delivery: Delivery) {
  return {
    name: delivery.name.trim() ? undefined : "Add the name for the parcel",
    email: isEmail(delivery.email)
      ? undefined
      : "Add the full address, like name@example.com",
    address: delivery.address.trim()
      ? undefined
      : "Add the street and house number",
    city: delivery.city ? undefined : "Choose the city we deliver to",
    postcode: /^[a-z]{1,2}\d[a-z\d]?\s*\d[a-z]{2}$/i.test(
      delivery.postcode.trim(),
    )
      ? undefined
      : "Add a full postcode, like BS1 4ND",
  };
}

/** A three-step checkout: cart, delivery, then where the demo stops. */
export default function Checkout() {
  const [current, setCurrent] = useState(0);
  const [reached, setReached] = useState(0);
  const [cart, setCart] = useState(firstCart);
  const [delivery, setDelivery] = useState(firstDelivery);
  const [speed, setSpeed] = useState<Speed>("standard");
  const [gifts, setGifts] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [saving, setSaving] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  const errors = problems(delivery);
  const shown: Partial<typeof errors> = submitted ? errors : {};

  useEffect(() => {
    if (attempt === 0) return;
    form.current
      ?.querySelector<HTMLElement>('[aria-invalid="true"]')
      ?.focus();
  }, [attempt]);

  useEffect(() => {
    if (!saving) return;
    const done = window.setTimeout(() => {
      setSaving(false);
      setCurrent(2);
      setReached(2);
    }, 1400);
    return () => {
      window.clearTimeout(done);
    };
  }, [saving]);

  const goTo = (step: number) => {
    setCurrent(step);
    setReached((furthest) => Math.max(furthest, step));
  };

  const itemsPence = cart.reduce((sum, item) => sum + item.pence, 0);
  const speedChosen = speeds.find((option) => option.value === speed);
  const speedPence = speedChosen?.pence ?? 0;
  const giftPence = gifts.includes("wrap") ? giftWrapPence : 0;
  const totalPence = itemsPence + speedPence + giftPence;

  const edit = (change: Partial<Delivery>) => {
    setDelivery((previous) => ({ ...previous, ...change }));
  };

  return (
    <div className="grid gap-10">
      <Stepper
        label="Checkout"
        steps={steps}
        current={current}
        reached={reached}
        onReturn={(index) => {
          if (!saving) setCurrent(index);
        }}
      />

      {current === 0 && (
        <div className="grid gap-8">
          <List label="Your cart" empty="Your cart is empty.">
            {cart.map((item) => (
              <ListRow
                key={item.id}
                title={item.title}
                detail={item.detail}
                value={price(item.pence)}
                action={
                  <Button
                    onClick={() => {
                      const left = cart.filter((other) => other.id !== item.id);
                      setCart(left);
                      if (left.length === 0) setReached(0);
                    }}
                  >
                    Remove
                    <span className="sr-only"> {item.title}</span>
                  </Button>
                }
              />
            ))}
          </List>
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
            <p className="text-lg font-bold">
              Items: {price(itemsPence)}
            </p>
            {cart.length > 0 ? (
              <Button
                variant="primary"
                forward
                onClick={() => {
                  goTo(1);
                }}
              >
                Continue to delivery
              </Button>
            ) : (
              <Button
                onClick={() => {
                  setCart(firstCart);
                }}
              >
                Put the items back
              </Button>
            )}
          </div>
        </div>
      )}

      {current === 1 && (
        <form
          ref={form}
          noValidate
          className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-14"
          onSubmit={(event) => {
            event.preventDefault();
            if (saving) return;
            setSubmitted(true);
            if (Object.values(errors).some(Boolean)) {
              setAttempt((count) => count + 1);
              return;
            }
            setSaving(true);
          }}
        >
          <div className="grid content-start gap-8">
            <div className="grid gap-x-5 md:grid-cols-2">
              <Field label="Full name" error={shown.name}>
                <TextInput
                  autoComplete="name"
                  value={delivery.name}
                  onChange={(event) => {
                    edit({ name: event.target.value });
                  }}
                />
              </Field>
              <Field
                label="Email"
                help="For the delivery updates"
                error={shown.email}
              >
                <TextInput
                  type="email"
                  autoComplete="email"
                  value={delivery.email}
                  onChange={(event) => {
                    edit({ email: event.target.value });
                  }}
                />
              </Field>
              <Field label="Address" error={shown.address}>
                <TextInput
                  autoComplete="address-line1"
                  value={delivery.address}
                  onChange={(event) => {
                    edit({ address: event.target.value });
                  }}
                />
              </Field>
              <Field label="City" help="Cities we deliver to" error={shown.city}>
                <Select
                  options={cities}
                  placeholder="Choose a city"
                  value={delivery.city}
                  onValueChange={(city) => {
                    edit({ city });
                  }}
                />
              </Field>
              <Field label="Postcode" error={shown.postcode}>
                <TextInput
                  autoComplete="postal-code"
                  value={delivery.postcode}
                  onChange={(event) => {
                    edit({ postcode: event.target.value });
                  }}
                />
              </Field>
            </div>

            <RadioGroup
              legend="Delivery speed"
              value={speed}
              onValueChange={(value) => {
                const chosen = speeds.find((option) => option.value === value);
                if (chosen) setSpeed(chosen.value);
              }}
            >
              {speeds.map((option) => (
                <Radio
                  key={option.value}
                  value={option.value}
                  label={option.label}
                  help={option.help}
                />
              ))}
            </RadioGroup>

            <CheckboxGroup
              legend="Gift options"
              help="Both are optional"
              value={gifts}
              onValueChange={setGifts}
            >
              <Checkbox
                value="wrap"
                label="Gift wrap, £2.50"
                help="Brown paper and string, no plastic"
              />
              <Checkbox
                value="receipt"
                label="Leave the prices off the packing slip"
              />
            </CheckboxGroup>
          </div>

          <div className="grid content-start gap-6">
            <List label="Order summary" empty="Your cart is empty.">
              {cart.map((item) => (
                <ListRow
                  key={item.id}
                  title={item.title}
                  value={price(item.pence)}
                />
              ))}
              <ListRow
                title="Delivery"
                detail={speedChosen?.name}
                value={price(speedPence)}
              />
              {giftPence > 0 && (
                <ListRow title="Gift wrap" value={price(giftPence)} />
              )}
              <ListRow title="Total" value={price(totalPence)} />
            </List>
            <Button
              type="submit"
              variant="primary"
              forward={!saving}
              loading={saving}
              className="w-full"
            >
              {saving ? "Continuing to payment" : "Continue to payment"}
            </Button>
          </div>
        </form>
      )}

      {current === 2 && (
        <div className="grid justify-items-start gap-4">
          <p role="status" className="text-2xl font-extrabold tracking-[-0.02em]">
            Payment is where this demo stops.
          </p>
          <p className="max-w-[36rem] text-lg leading-relaxed font-medium text-timetable-grey">
            Nothing was charged and nothing was sent. The order would total{" "}
            {price(totalPence)}, delivered to {delivery.name.trim()} in{" "}
            {delivery.city}. Use the stepper to go back to the cart or the
            delivery details.
          </p>
        </div>
      )}
    </div>
  );
}
