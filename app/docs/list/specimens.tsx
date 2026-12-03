"use client";

import { Button, List, ListRow } from "bottega-ui";
import { useState } from "react";
import { Specimen, Specimens } from "../_family/doc-parts";

const addresses = [
  { id: "palma", title: "Calle de la Palma 14, 2B", detail: "28004 Madrid" },
  { id: "america", title: "Avenida de América 3", detail: "28002 Madrid" },
];

/** List rows are not pressable themselves; a row action does the choosing. */
function ChosenAddress() {
  const [chosen, setChosen] = useState("palma");

  return (
    <List label="Delivery address" empty="No saved addresses">
      {addresses.map((address) => (
        <ListRow
          key={address.id}
          title={address.title}
          detail={address.detail}
          selected={chosen === address.id}
          action={
            chosen === address.id ? undefined : (
              <Button
                onClick={() => {
                  setChosen(address.id);
                }}
              >
                Deliver here
              </Button>
            )
          }
        />
      ))}
    </List>
  );
}

export function ListStates() {
  return (
    <Specimens>
      <Specimen
        width="wide"
        name="Rows with values"
        note="Each row reads its title, its detail and its value, in that order. Rows are separated by 2px rules, never boxed into cards."
      >
        <div className="max-w-96">
          <List label="Your order" empty="Your cart is empty">
            <ListRow
              title="Linen apron, ink"
              detail="1 × €48.00"
              value="€48.00"
            />
            <ListRow
              title="Brass pen nib set"
              detail="2 × €18.00"
              value="€36.00"
            />
          </List>
        </div>
      </Specimen>
      <Specimen
        width="wide"
        name="Rows with actions"
        note="A row's action is a quiet button, reached with Tab."
      >
        <div className="max-w-96">
          <List label="Saved addresses" empty="No saved addresses">
            {addresses.map((address) => (
              <ListRow
                key={address.id}
                title={address.title}
                detail={address.detail}
                action={<Button>Edit</Button>}
              />
            ))}
          </List>
        </div>
      </Specimen>
      <Specimen
        width="wide"
        name="A selected row"
        note="The selected row takes the stone fill and the ink check before its title, and assistive technology hears it as selected. Here the fill is on white; press Deliver here to move it."
      >
        <div className="max-w-96 bg-panel-white p-4">
          <ChosenAddress />
        </div>
      </Specimen>
      <Specimen
        width="wide"
        name="Given long text"
        note="Titles and details wrap; the value keeps its place at the end."
      >
        <div className="max-w-96">
          <List label="Your order" empty="Your cart is empty">
            <ListRow
              title="Hand-stitched linen apron in ink, with a brass buckle and two deep pockets"
              detail="1 × €48.00, made to order and sent within ten working days"
              value="€48.00"
            />
          </List>
        </div>
      </Specimen>
      <Specimen
        width="wide"
        name="Empty"
        note="A list with no rows shows its empty message instead."
      >
        <div className="max-w-96">
          <List label="Your order" empty="Your cart is empty" />
        </div>
      </Specimen>
    </Specimens>
  );
}
