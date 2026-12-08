import { ComponentStates } from "@/shared/specimen";
import { Code } from "@/shared/rich-text";
import { type FamilyContent } from "@/widgets/documentation-page";
import {
  ConfirmStates,
  DialogCloseStates,
  DialogStates,
} from "./dialog-specimens";

const usage = `"use client";

import {
  Button,
  Confirm,
  Dialog,
  DialogClose,
  Field,
  TextInput,
} from "bottega-ui";
import { useState } from "react";

export function AddressActions({
  name,
  onRename,
  onDelete,
}: {
  name: string;
  onRename: (name: string) => void;
  onDelete: () => void;
}) {
  const [renaming, setRenaming] = useState(false);
  const [draft, setDraft] = useState(name);

  return (
    <div className="flex gap-3">
      <Dialog
        trigger={<Button>Rename</Button>}
        title="Rename this address"
        description="The name shows at checkout."
        open={renaming}
        onOpenChange={setRenaming}
        actions={
          <>
            <DialogClose render={<Button>Cancel</Button>} />
            <Button
              variant="primary"
              onClick={() => {
                onRename(draft);
                setRenaming(false);
              }}
            >
              Save name
            </Button>
          </>
        }
      >
        <Field label="Name">
          <TextInput
            value={draft}
            onChange={(event) => {
              setDraft(event.target.value);
            }}
          />
        </Field>
      </Dialog>
      <Confirm
        trigger={<Button>Delete</Button>}
        title="Delete this address?"
        description="It goes from your address book."
        cancel={<Button>Cancel</Button>}
        confirm={
          <Button variant="destructive" onClick={onDelete}>
            Delete address
          </Button>
        }
      />
    </div>
  );
}`;

const openProperties = [
  {
    name: "open",
    type: "boolean",
    description: "Whether it is open, when your app holds it.",
  },
  {
    name: "defaultOpen",
    type: "boolean",
    description: "Whether it starts open, when it holds its own state.",
  },
  {
    name: "onOpenChange",
    type: "(open: boolean) => void",
    description: "Called when a person opens or closes it.",
  },
] as const;

export const dialogFamily: FamilyContent = {
  slug: "dialog",
  intro: (
    <>
      <p>
        A dialog is a panel in the middle of the screen that asks for a
        person&apos;s attention before they return to the page, such as renaming
        an address. It is named by its title and closes with its close button,
        Escape, a press outside or its own Cancel. Focus then goes back to the
        button that opened it.
      </p>
      <p>
        Confirm is the dialog a destructive action opens to ask before it runs.
        It has no close button: Cancel or Escape says no, and a press outside
        does nothing. DialogClose turns any button inside a dialog into one that
        closes it.
      </p>
    </>
  ),
  tryIt: (
    <>
      Press any button below to open the real thing. Tab moves between its
      controls and stays inside until it closes.
    </>
  ),
  states: (
    <>
      <ComponentStates component="Dialog" />
      <DialogStates />
      <ComponentStates component="Confirm" />
      <ConfirmStates />
      <ComponentStates component="DialogClose" />
      <DialogCloseStates />
    </>
  ),
  usage: {
    prose: (
      <>
        <p>
          Pass the button that opens it as <Code>trigger</Code>. A dialog holds
          its own open state; give it <Code>open</Code> and{" "}
          <Code>onOpenChange</Code> when your app needs to close it, such as
          after a save. Put a Cancel in <Code>actions</Code> with{" "}
          <Code>DialogClose</Code>, and the main action last.
        </p>
        <p>
          A confirm closes itself whichever button is pressed, so its{" "}
          <Code>confirm</Code> button only needs the <Code>onClick</Code> that
          does the work. <Code>closeName</Code> translates the name of a
          dialog&apos;s close button.
        </p>
      </>
    ),
    code: usage,
    label: "Using Dialog, DialogClose and Confirm",
  },
  props: [
    {
      component: "Dialog",
      props: [
        {
          name: "trigger",
          type: "ReactElement",
          description:
            "Required. The button that opens the dialog. Focus returns to it when the dialog closes.",
        },
        {
          name: "title",
          type: "ReactNode",
          description: "Required. Names the dialog, beside its close button.",
        },
        {
          name: "description",
          type: "ReactNode",
          description:
            "A grey line under the title, which describes the dialog.",
        },
        {
          name: "children",
          type: "ReactNode",
          description:
            "What the dialog holds. Focus lands on its first field when it opens, or on the close button when there is none.",
        },
        {
          name: "actions",
          type: "ReactNode",
          description:
            "Buttons along the bottom, the main action last. On a phone they stack full width with the main action on top.",
        },
        ...openProperties,
        {
          name: "closeName",
          type: "string",
          description: "Names the close button. “Close” when left out.",
        },
        {
          name: "className",
          type: "string",
          description: "Classes for the panel.",
        },
        {
          name: "classNames",
          type: "{ backdrop, viewport, popup, header, title, close, description, body, actions }",
          description: "Classes for each part, each a string.",
        },
      ],
    },
    {
      component: "Confirm",
      props: [
        {
          name: "trigger",
          type: "ReactElement",
          description:
            "Required. The button that opens the confirm. Focus returns to it when the confirm closes.",
        },
        {
          name: "title",
          type: "ReactNode",
          description:
            "Required. The question, such as “Delete this address?”, which names the confirm.",
        },
        {
          name: "description",
          type: "ReactNode",
          description: "A grey line under the question, which describes it.",
        },
        {
          name: "cancel",
          type: "ReactElement",
          description:
            "Required. The button that says no. Focus starts on it, and pressing it closes the confirm.",
        },
        {
          name: "confirm",
          type: "ReactElement",
          description:
            "Required. The destructive button, which names what it destroys. Pressing it runs its onClick and closes the confirm.",
        },
        ...openProperties,
        {
          name: "className",
          type: "string",
          description: "Classes for the panel.",
        },
        {
          name: "classNames",
          type: "{ backdrop, viewport, popup, title, description, actions }",
          description: "Classes for each part, each a string.",
        },
      ],
    },
    {
      component: "DialogClose",
      props: [
        {
          name: "render",
          type: "ReactElement",
          description:
            "Required. The button to draw, such as a Cancel. Pressing it closes the dialog it sits in.",
        },
      ],
    },
  ],
  keyboard: {
    rows: [
      {
        keys: ["Enter"],
        does: "On the trigger, opens it. Focus lands on the first field, on the close button when there is no field, or on Cancel in a confirm.",
      },
      {
        keys: ["Tab"],
        does: "Moves between the controls in the open dialog or confirm. Focus stays inside it until it closes.",
      },
      {
        keys: ["Escape"],
        does: "Closes it and returns focus to the trigger. In a confirm, it says no without running the action.",
      },
    ],
  },
};
