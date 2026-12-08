"use client";

import { Button, Checkbox, CheckboxGroup, Sheet } from "bottega-ui";
import { Specimen, Specimens } from "@/shared/specimen";

const menu = ["Orders", "Addresses", "Payment methods", "Sign out"];

function MenuItems() {
  return (
    <ul className="grid">
      {menu.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function SheetStates() {
  return (
    <Specimens>
      <Specimen
        name="From the start"
        note="On a phone it rises from the bottom, full width, with panel corners on top and a short ink grip to drag it down. From 40rem wide it opens against the start edge, full height and 24rem wide. Focus lands on the square close button."
      >
        <Sheet trigger={<Button>Menu</Button>} title="Menu">
          <MenuItems />
        </Sheet>
      </Specimen>
      <Specimen
        name="From the end"
        note="From 40rem wide it opens against the end edge and swipes away toward it. On a phone it still rises from the bottom."
      >
        <Sheet trigger={<Button>Filters</Button>} title="Filters" side="end">
          <CheckboxGroup legend="Delivery">
            <Checkbox value="today" label="Arrives today" />
            <Checkbox value="returns" label="Free returns" />
          </CheckboxGroup>
        </Sheet>
      </Specimen>
      <Specimen
        name="Given a long title"
        note="The title wraps beside the close button, which keeps its square."
      >
        <Sheet
          trigger={<Button>Delivery options</Button>}
          title="Delivery options for this order and the next one"
        >
          <p>Orders placed before noon leave the same day.</p>
        </Sheet>
      </Specimen>
    </Specimens>
  );
}
