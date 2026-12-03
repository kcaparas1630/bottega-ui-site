"use client";

import { Button } from "bottega-ui";
import { useState } from "react";
import { Specimen, Specimens } from "../_family/doc-parts";

function PlaceOrder() {
  const [placing, setPlacing] = useState(false);

  return (
    <Button
      variant="primary"
      loading={placing}
      onClick={() => {
        setPlacing(true);
        window.setTimeout(() => {
          setPlacing(false);
        }, 2400);
      }}
    >
      Place order
    </Button>
  );
}

export function ButtonStates() {
  return (
    <Specimens>
      <Specimen
        name="Quiet"
        note="The button with no variant chosen. Ink on white; hover sinks it to the stone ground."
      >
        <Button>Back to cart</Button>
      </Specimen>
      <Specimen
        name="Primary"
        note="The forward action, in Line Yellow with an ink edge. One to a screen."
      >
        <Button variant="primary">Place order</Button>
      </Specimen>
      <Specimen
        name="Destructive"
        note="Signal Red with a white label that names what it destroys. It never carries the forward arrow."
      >
        <Button variant="destructive">Delete this address</Button>
      </Specimen>
      <Specimen
        name="Forward"
        note="A primary button with forward set carries an arrow, which assistive technology does not read. Hover or hold it down and the arrow departs 3px."
      >
        <Button variant="primary" forward>
          Continue to payment
        </Button>
      </Specimen>
      <Specimen
        name="Disabled"
        note="Every variant turns grey in fill, border and label together. Tab skips it and it cannot be pressed."
      >
        <div className="flex flex-wrap gap-3">
          <Button disabled>Back to cart</Button>
          <Button variant="primary" disabled>
            Place order
          </Button>
          <Button variant="destructive" disabled>
            Delete
          </Button>
        </div>
      </Specimen>
      <Specimen
        name="Loading"
        note="Each variant keeps its resting fill and shows a mark travelling along its bottom. It keeps its name, is announced as busy and ignores presses. Under reduced motion the mark spans the button and fades in and out."
      >
        <div className="flex flex-wrap gap-3">
          <Button loading>Saving</Button>
          <Button variant="primary" loading>
            Placing order
          </Button>
          <Button variant="destructive" loading>
            Deleting
          </Button>
        </div>
      </Specimen>
      <Specimen
        name="Loading after a press"
        note="Press it with the pointer, or Tab to it and press Enter. It stays focused while it works, then comes back after a moment."
      >
        <PlaceOrder />
      </Specimen>
      <Specimen
        name="Given a long label"
        note="A label that does not fit wraps onto more lines; the button grows to hold it."
      >
        <div className="w-72">
          <Button variant="primary">
            Continue to payment and confirm the delivery address
          </Button>
        </div>
      </Specimen>
    </Specimens>
  );
}
