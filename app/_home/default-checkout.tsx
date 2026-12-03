"use client";

import { useRef } from "react";
import { type CheckoutSkinProperties, cities } from "./checkout-order";
import { useSkinEntrance } from "./skin-entrance";

const field =
  "h-9 w-full rounded-lg border border-[#cfcfcf] bg-white px-2.5 font-[Arial,sans-serif] text-sm text-[#333] shadow-[0_1px_2px_rgba(0,0,0,0.06)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563eb]";
const label = "mb-2 block font-[Arial,sans-serif] text-[13px] text-[#666]";

/** The same checkout as a typical default kit would draw it. */
export function DefaultCheckout({
  order,
  onChange,
  flipped,
}: CheckoutSkinProperties) {
  const skin = useRef<HTMLFormElement>(null);
  useSkinEntrance(skin, flipped);

  return (
    <form
      ref={skin}
      className="grid gap-6"
      onSubmit={(event) => {
        event.preventDefault();
      }}
    >
      <div className="grid gap-5 md:grid-cols-3">
        <label data-settle>
          <span className={label}>Email</span>
          <input
            className={field}
            type="email"
            required
            value={order.email}
            onChange={(event) => {
              onChange({ ...order, email: event.target.value });
            }}
          />
        </label>
        <label data-settle className="hidden md:block">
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
        <label data-settle className="hidden md:block">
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
        data-settle
        type="submit"
        className="h-9 w-fit cursor-pointer rounded-lg bg-[#2563eb] px-4 font-[Arial,sans-serif] text-sm text-white shadow-[0_4px_12px_rgba(37,99,235,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
      >
        Continue to payment
      </button>
    </form>
  );
}
