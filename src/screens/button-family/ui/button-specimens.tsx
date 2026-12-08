"use client";

import { Button } from "bottega-ui";
import Link from "next/link";
import { usePretendWork } from "@/shared/pretend-work";
import { Specimen, Specimens } from "@/shared/specimen";

function PlaceOrder() {
  const { working: placing, start: place } = usePretendWork(2400);

  return (
    <Button variant="primary" loading={placing} onClick={place}>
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
        name="Link"
        note="Underlined ink text at the height of its words, for an action inside a sentence. Hover or press it and the underline thickens. It never carries the forward arrow."
      >
        <p className="text-base">
          Didn&apos;t get the email? <Button variant="link">Resend code</Button>
        </p>
      </Specimen>
      <Specimen
        name="Rendered as a link"
        note="Given a link in render, it is a real link that goes to another page, drawn as a button. It takes the forward arrow, and has no loading or disabled state."
      >
        <Button variant="primary" forward render={<Link href="/docs" />}>
          Get started
        </Button>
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
          <Button variant="link" disabled>
            Resend code
          </Button>
        </div>
      </Specimen>
      <Specimen
        name="Loading"
        note="Each variant keeps its resting fill and shows a mark travelling along its bottom. It keeps its name, is announced as busy and ignores presses. On a link button the underline becomes the mark. Under reduced motion the mark is a third of the width, held in the middle of its faint groove, and fades in place."
      >
        <div className="flex flex-wrap gap-3">
          <Button loading>Saving</Button>
          <Button variant="primary" loading>
            Placing order
          </Button>
          <Button variant="destructive" loading>
            Deleting
          </Button>
          <Button variant="link" loading>
            Resending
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
