"use client";

import { Button, Field, Select, Switch, TextInput } from "bottega-ui";
import { useState } from "react";
import { CopyCommand } from "./copy-command";
import { StartBuilding } from "./start-building";

const cities = [
  { value: "Madrid", label: "Madrid" },
  { value: "Sevilla", label: "Sevilla" },
  { value: "Valencia", label: "Valencia" },
];

type Order = { email: string; city: string; postcode: string };

function DefaultCheckout({
  order,
  onChange,
}: {
  order: Order;
  onChange: (order: Order) => void;
}) {
  const field =
    "h-9 w-full rounded-lg border border-[#cfcfcf] bg-white px-2.5 font-[Arial,sans-serif] text-sm text-[#333] shadow-[0_1px_2px_rgba(0,0,0,0.06)]";
  const label = "mb-2 block font-[Arial,sans-serif] text-[13px] text-[#666]";

  return (
    <form
      className="skin-in grid gap-6"
      onSubmit={(event) => {
        event.preventDefault();
      }}
    >
      <div className="grid gap-5 md:grid-cols-3">
        <label>
          <span className={label}>Email</span>
          <input
            className={field}
            value={order.email}
            onChange={(event) => {
              onChange({ ...order, email: event.target.value });
            }}
          />
        </label>
        <label>
          <span className={label}>City</span>
          <select
            className={field}
            value={order.city}
            onChange={(event) => {
              onChange({ ...order, city: event.target.value });
            }}
          >
            {cities.map((city) => (
              <option key={city.value}>{city.value}</option>
            ))}
          </select>
        </label>
        <label>
          <span className={label}>Postcode</span>
          <input
            className={field}
            value={order.postcode}
            onChange={(event) => {
              onChange({ ...order, postcode: event.target.value });
            }}
          />
        </label>
      </div>
      <button
        type="submit"
        className="h-9 w-fit cursor-pointer rounded-lg bg-[#2563eb] px-4 font-[Arial,sans-serif] text-sm text-white shadow-[0_4px_12px_rgba(37,99,235,0.35)]"
      >
        Continue to payment
      </button>
    </form>
  );
}

function DesignedCheckout({
  order,
  onChange,
}: {
  order: Order;
  onChange: (order: Order) => void;
}) {
  return (
    <form
      className="skin-in grid gap-6"
      onSubmit={(event) => {
        event.preventDefault();
      }}
    >
      <div className="grid gap-x-5 md:grid-cols-3">
        <Field label="Email" help="For the delivery updates">
          <TextInput
            value={order.email}
            onChange={(event) => {
              onChange({ ...order, email: event.target.value });
            }}
          />
        </Field>
        <Field label="City" help="Cities we deliver to">
          <Select
            options={cities}
            value={order.city}
            onValueChange={(city) => {
              onChange({ ...order, city: city ?? order.city });
            }}
          />
        </Field>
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
      <Button type="submit" variant="primary" forward className="w-fit">
        Continue to payment
      </Button>
    </form>
  );
}

export function SwitchHero() {
  const [designed, setDesigned] = useState(false);
  const [order, setOrder] = useState<Order>({
    email: "maria@example.com",
    city: "Sevilla",
    postcode: "41001",
  });

  return (
    <>
      <section
        aria-labelledby="claim"
        className="bg-sign-ink px-6 text-panel-white md:px-14"
      >
        <div className="grid gap-x-10 gap-y-10 pt-10 pb-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:pt-14">
          <div className="grid max-w-[40rem] gap-6">
            <h1
              id="claim"
              className="text-[clamp(4rem,9.5vw,8.75rem)] leading-[0.86] font-extrabold tracking-[-0.04em]"
            >
              We draw the line.
            </h1>
            <p className="text-[clamp(1.5rem,2.4vw,2.1rem)] leading-tight font-bold tracking-[-0.015em] text-panel-white/70">
              Between default and designed.
            </p>
          </div>
          <div className="relative grid justify-items-start gap-6 [--sw:calc(100vw-3rem)] lg:row-span-2 lg:justify-items-center lg:self-center lg:[--sw:clamp(15rem,36vw,35rem)]">
            <Switch
              label="Show the checkout designed with bottega-ui"
              checked={designed}
              onCheckedChange={setDesigned}
              classNames={{
                labelText: "sr-only",
                label: "min-h-0 py-0",
                line: "h-[calc(var(--sw)*0.52)] w-(--sw) border-0 bg-ahead-grey p-[calc(var(--sw)*0.04)] not-data-disabled:data-checked:bg-line-yellow focus-visible:shadow-[0_0_0_4px_var(--color-sign-ink),0_0_0_8px_var(--color-panel-white)]",
                thumb:
                  "size-[calc(var(--sw)*0.44)] data-checked:translate-x-[calc(var(--sw)*0.48)]",
              }}
            />
            <p className="pointer-events-none absolute -top-10 right-0 rotate-[9deg] lg:-top-12 lg:-right-2 rounded-panel border-[3px] border-sign-ink bg-panel-white px-4 py-2.5 text-[22px] leading-none font-extrabold tracking-[-0.01em] text-sign-ink shadow-[0_0_0_3px_var(--color-panel-white)]">
              v0.1.0
              <span className="mt-1 block text-[15px] font-bold text-timetable-grey">
                now on npm
              </span>
            </p>
            <p
              className="flex flex-wrap items-baseline gap-x-5 gap-y-1 text-2xl font-extrabold tracking-[-0.01em]"
              aria-hidden="true"
            >
              <span
                className={
                  designed ? "text-panel-white/35" : "text-panel-white"
                }
              >
                Default
              </span>
              <span
                className={
                  designed ? "text-panel-white" : "text-panel-white/35"
                }
              >
                Designed
              </span>
              <span className="text-[15px] font-bold tracking-normal text-panel-white/70">
                Flip it. The checkout below changes with you.
              </span>
            </p>
          </div>
          <div className="grid max-w-[40rem] content-start gap-6">
            <p className="max-w-[33rem] text-lg leading-relaxed font-medium text-panel-white/70">
              React components for Tailwind CSS v4, designed to the last state,
              with motion built in and accessibility proven by tests.
            </p>
            <div className="flex flex-wrap items-center gap-3.5">
              <StartBuilding />
              <CopyCommand command="npm install bottega-ui" tone="ink" />
            </div>
          </div>
        </div>
      </section>

      <div className="relative px-6 md:px-14">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1/2 bg-sign-ink"
        />
        <div className="relative overflow-hidden rounded-[10px] border-2 border-sign-ink bg-panel-white text-sign-ink">
          <div className="flex h-10 items-center justify-between border-b-2 border-disabled-fill px-4">
            <span className="flex gap-2" aria-hidden="true">
              <span className="size-3 rounded-full bg-disabled-fill" />
              <span className="size-3 rounded-full bg-disabled-fill" />
              <span className="size-3 rounded-full bg-disabled-fill" />
            </span>
            <span className="text-sm font-bold text-timetable-grey">
              {designed
                ? "This checkout, with bottega-ui"
                : "This checkout, with a default kit"}
            </span>
          </div>
          <div className="px-6 py-10 md:px-10">
            {designed ? (
              <DesignedCheckout
                key="designed"
                order={order}
                onChange={setOrder}
              />
            ) : (
              <DefaultCheckout
                key="default"
                order={order}
                onChange={setOrder}
              />
            )}
          </div>
        </div>
      </div>
    </>
  );
}
