"use client";

import {
  Button,
  Confirm,
  Dialog,
  DialogClose,
  Field,
  TextInput,
} from "bottega-ui";
import { useState } from "react";
import { Specimen, Specimens } from "@/shared/specimen";

function RenameAddress({ title }: { title: string }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog
      trigger={<Button>Rename</Button>}
      title={title}
      description="The name shows at checkout."
      open={open}
      onOpenChange={setOpen}
      actions={
        <>
          <DialogClose render={<Button>Cancel</Button>} />
          <Button
            variant="primary"
            forward
            onClick={() => {
              setOpen(false);
            }}
          >
            Save name
          </Button>
        </>
      }
    >
      <Field label="Name">
        <TextInput defaultValue="Home" />
      </Field>
    </Dialog>
  );
}

export function DialogStates() {
  return (
    <Specimens>
      <Specimen
        level={4}
        name="With a field"
        note="Opens in the middle of the screen over the ink dim: Panel White with a 2px ink edge on every side. Focus lands on the Name field. Cancel and Save name sit bottom right, the main action last; on a phone they stack full width with Save name on top."
      >
        <RenameAddress title="Rename this address" />
      </Specimen>
      <Specimen
        level={4}
        name="With nothing to fill in"
        note="No field, so focus lands on the square close button. With no actions, nothing sits under its body."
      >
        <Dialog trigger={<Button>Delivery</Button>} title="Delivery">
          <p>Orders placed before noon leave the same day.</p>
        </Dialog>
      </Specimen>
      <Specimen
        level={4}
        name="Given a long title"
        note="The title wraps beside the close button, which keeps its square."
      >
        <RenameAddress title="Rename the address we deliver your weekday orders to" />
      </Specimen>
    </Specimens>
  );
}

export function ConfirmStates() {
  return (
    <Specimens>
      <Specimen
        level={4}
        name="Asking before a delete"
        note="No close button. Focus starts on Cancel, the red button names what it destroys, and a press outside leaves it open."
      >
        <Confirm
          trigger={<Button>Delete</Button>}
          title="Delete this address?"
          description="12 Calle Mayor, Madrid goes from your address book. Orders already placed still arrive."
          cancel={<Button>Cancel</Button>}
          confirm={<Button variant="destructive">Delete address</Button>}
        />
      </Specimen>
      <Specimen
        level={4}
        name="Given a long question and labels"
        note="The question wraps over several lines. On a phone the buttons stack full width, the red one on top."
      >
        <Confirm
          trigger={<Button>Delete all</Button>}
          title="Delete every address in your address book?"
          description="12 Calle Mayor in Madrid, 4 Rua Augusta in Lisbon and 9 Via Roma in Turin go from your address book. Orders already placed still arrive at the address they were sent to."
          cancel={<Button>Keep my addresses</Button>}
          confirm={
            <Button variant="destructive">Delete all three addresses</Button>
          }
        />
      </Specimen>
    </Specimens>
  );
}

export function DialogCloseStates() {
  return (
    <Specimens>
      <Specimen
        level={4}
        name="Given a Done button"
        note="DialogClose draws the button it is given, here a primary Done. Pressing it closes the dialog and returns focus to the trigger."
      >
        <Dialog
          trigger={<Button>Opening hours</Button>}
          title="Opening hours"
          actions={
            <DialogClose render={<Button variant="primary">Done</Button>} />
          }
        >
          <p>The shop answers orders from 9 to 6, Monday to Saturday.</p>
        </Dialog>
      </Specimen>
    </Specimens>
  );
}
