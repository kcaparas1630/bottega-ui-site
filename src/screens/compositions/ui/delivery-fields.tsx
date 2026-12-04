"use client";

import { Field, Select, TextInput } from "bottega-ui";
import {
  cities,
  type Delivery,
  type DeliveryProblems,
} from "../model/checkout-order";

export function DeliveryFields({
  delivery,
  shown,
  onEdit,
}: {
  delivery: Delivery;
  shown: Partial<DeliveryProblems>;
  onEdit: (change: Partial<Delivery>) => void;
}) {
  return (
    <div className="grid gap-x-5 md:grid-cols-2">
      <Field label="Full name" error={shown.name}>
        <TextInput
          autoComplete="name"
          value={delivery.name}
          onChange={(event) => {
            onEdit({ name: event.target.value });
          }}
        />
      </Field>
      <Field label="Email" help="For the delivery updates" error={shown.email}>
        <TextInput
          type="email"
          autoComplete="email"
          value={delivery.email}
          onChange={(event) => {
            onEdit({ email: event.target.value });
          }}
        />
      </Field>
      <Field label="Address" error={shown.address}>
        <TextInput
          autoComplete="address-line1"
          value={delivery.address}
          onChange={(event) => {
            onEdit({ address: event.target.value });
          }}
        />
      </Field>
      <Field label="City" help="Cities we deliver to" error={shown.city}>
        <Select
          options={cities}
          placeholder="Choose a city"
          value={delivery.city}
          onValueChange={(city) => {
            onEdit({ city });
          }}
        />
      </Field>
      <Field label="Postcode" error={shown.postcode}>
        <TextInput
          autoComplete="postal-code"
          value={delivery.postcode}
          onChange={(event) => {
            onEdit({ postcode: event.target.value });
          }}
        />
      </Field>
    </div>
  );
}
