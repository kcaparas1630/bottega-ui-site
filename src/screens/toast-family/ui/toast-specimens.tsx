"use client";

import { Button, ToastProvider, useToast, type ToastOptions } from "bottega-ui";
import type { ReactNode } from "react";
import { Specimen, Specimens } from "@/shared/specimen";

function Raise({
  toasts,
  children,
}: {
  toasts: readonly ToastOptions[];
  children: ReactNode;
}) {
  const toast = useToast();

  return (
    <Button
      onClick={() => {
        for (const options of toasts) {
          toast.add(options);
        }
      }}
    >
      {children}
    </Button>
  );
}

const undo = { label: "Undo", onClick: () => {} };

export function ToastStates() {
  return (
    <ToastProvider>
      <Specimens>
        <Specimen
          name="Plain"
          note="A Panel White toast with the 2px ink edge and a square ✕ rises at the bottom right, or the bottom centre of a phone, and leaves after 5 seconds."
        >
          <Raise toasts={[{ title: "Address saved" }]}>Save address</Raise>
        </Specimen>
        <Specimen
          name="With a description"
          note="The description sits under the title in grey."
        >
          <Raise
            toasts={[
              {
                title: "Address saved",
                description: "We'll deliver #2041 to 14 Calle Mayor.",
              },
            ]}
          >
            Save address
          </Raise>
        </Specimen>
        <Specimen
          name="Success"
          note="A Line Green triangle with a white check in its start corner. A screen reader hears Success before the title."
        >
          <Raise
            toasts={[
              {
                title: "Payment received",
                description: "£48.00 from Ana Mendes.",
                type: "success",
              },
            ]}
          >
            Take payment
          </Raise>
        </Specimen>
        <Specimen
          name="Warning"
          note="A Line Yellow triangle with an ink ! in its start corner, heard as Warning."
        >
          <Raise
            toasts={[
              {
                title: "Stock is low",
                description: "Three left of the linen shirt.",
                type: "warning",
              },
            ]}
          >
            Check stock
          </Raise>
        </Specimen>
        <Specimen
          name="Error"
          note="A Signal Red triangle with a white cross, read out at once. It stays until its ✕ closes it."
        >
          <Raise
            toasts={[
              {
                title: "Couldn't save address",
                description: "Check your connection and try again.",
                type: "error",
              },
            ]}
          >
            Save address
          </Raise>
        </Specimen>
        <Specimen
          name="With an action"
          note="Undo is underlined under the description. Pressing it closes the toast, and the toast stays 10 seconds."
        >
          <Raise
            toasts={[
              {
                title: "Order cancelled",
                description: "#2041 won't ship.",
                action: undo,
              },
            ]}
          >
            Cancel order
          </Raise>
        </Specimen>
        <Specimen
          name="Several at once"
          note="Four are raised and three show, the newest at the bottom. Point at one to hold it."
        >
          <Raise
            toasts={[
              { title: "Address saved" },
              { title: "Payment received", type: "success" },
              { title: "Stock is low", type: "warning" },
              { title: "Order cancelled", action: undo },
            ]}
          >
            Raise four
          </Raise>
        </Specimen>
      </Specimens>
    </ToastProvider>
  );
}
