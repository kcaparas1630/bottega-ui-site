"use client";

import { List, ListRow } from "bottega-ui";
import { type Item, type orderTotals, price } from "../model/checkout-order";

export function OrderSummary({
  cart,
  speedName,
  totals,
}: {
  cart: readonly Item[];
  speedName: string | undefined;
  totals: ReturnType<typeof orderTotals>;
}) {
  return (
    <List label="Order summary" empty="Your cart is empty.">
      {cart.map((item) => (
        <ListRow key={item.id} title={item.title} value={price(item.pence)} />
      ))}
      <ListRow
        title="Delivery"
        detail={speedName}
        value={price(totals.speed)}
      />
      {totals.gift > 0 && (
        <ListRow title="Gift wrap" value={price(totals.gift)} />
      )}
      <ListRow title="Total" value={price(totals.total)} />
    </List>
  );
}
