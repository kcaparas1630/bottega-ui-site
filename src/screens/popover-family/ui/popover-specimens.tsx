"use client";

import {
  Button,
  Checkbox,
  CheckboxGroup,
  Popover,
  PopoverClose,
} from "bottega-ui";
import { useState } from "react";
import { Specimen, Specimens } from "@/shared/specimen";

function StatusFilter() {
  const [open, setOpen] = useState(false);

  return (
    <Popover
      trigger={<Button>Status</Button>}
      title="Status"
      open={open}
      onOpenChange={setOpen}
    >
      <CheckboxGroup legend="Show orders that are" defaultValue={["paid"]}>
        <Checkbox value="paid" label="Paid" />
        <Checkbox value="refunded" label="Refunded" />
      </CheckboxGroup>
      <div className="flex gap-2">
        <PopoverClose render={<Button>Cancel</Button>} />
        <Button
          variant="primary"
          onClick={() => {
            setOpen(false);
          }}
        >
          Apply
        </Button>
      </div>
    </Popover>
  );
}

export function PopoverStates() {
  return (
    <Specimens>
      <Specimen
        level={4}
        name="With a title"
        note="Opens 8px below Share, its start edge lined up with the button's. A 300px Panel White panel with a 2px ink edge and no shadow, the title large and bold at its top. Focus starts on Copy link."
      >
        <Popover
          trigger={<Button variant="primary">Share</Button>}
          title="Share this order"
        >
          <p>Anyone with the link can see it.</p>
          <div className="flex gap-2">
            <Button>Copy link</Button>
            <Button variant="primary">Send</Button>
          </div>
        </Popover>
      </Specimen>
      <Specimen
        level={4}
        name="With a label and an arrow"
        note="No title is drawn; the label names it for a screen reader. The arrow's tip sits on the centre of Account, and the panel opens 12px below it."
      >
        <Popover trigger={<Button>Account</Button>} label="Account" arrow>
          <p>Signed in as Alex Moreno</p>
          <div className="flex gap-2">
            <Button>Account settings</Button>
            <Button>Sign out</Button>
          </div>
        </Popover>
      </Specimen>
      <Specimen
        level={4}
        name="With nothing to press"
        note="Holds only words, so focus goes to the panel itself. A press outside, Delivery again or Escape closes it."
      >
        <Popover trigger={<Button>Delivery</Button>} title="Delivery">
          <p>Orders before 14:00 leave the same day.</p>
        </Popover>
      </Specimen>
    </Specimens>
  );
}

export function PopoverCloseStates() {
  return (
    <Specimens>
      <Specimen
        level={4}
        name="A Cancel button"
        note="Cancel is a quiet Button made with PopoverClose: it closes the popover and returns focus to Status. Apply closes it from your own code."
      >
        <StatusFilter />
      </Specimen>
    </Specimens>
  );
}
