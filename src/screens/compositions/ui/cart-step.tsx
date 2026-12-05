"use client";

import { Button, List, ListRow } from "bottega-ui";
import { type Item, price } from "../model/checkout-order";

export function CartStep({
  cart,
  itemsPence,
  onRemove,
  onRestore,
  onContinue,
}: {
  cart: readonly Item[];
  itemsPence: number;
  onRemove: (item: Item) => void;
  onRestore: () => void;
  onContinue: () => void;
}) {
  return (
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
                  onRemove(item);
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
        <p className="text-lg font-bold">Items: {price(itemsPence)}</p>
        {cart.length > 0 ? (
          <Button variant="primary" forward onClick={onContinue}>
            Continue to delivery
          </Button>
        ) : (
          <Button onClick={onRestore}>Put the items back</Button>
        )}
      </div>
    </div>
  );
}
