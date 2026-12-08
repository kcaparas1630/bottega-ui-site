import { Code } from "@/shared/rich-text";
import { type FamilyContent } from "@/widgets/documentation-page";
import { ToastStates } from "./toast-specimens";

const usage = `// app/providers.tsx
"use client";

import { ToastProvider } from "bottega-ui";
import type { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  return <ToastProvider>{children}</ToastProvider>;
}

// app/orders/cancel-order.tsx
"use client";

import { Button, useToast } from "bottega-ui";

export function CancelOrder({
  cancel,
  restore,
}: {
  cancel: () => void;
  restore: () => void;
}) {
  const toast = useToast();

  return (
    <Button
      variant="destructive"
      onClick={() => {
        cancel();
        toast.add({
          title: "Order cancelled",
          description: "#2041 won't ship.",
          action: { label: "Undo", onClick: restore },
        });
      }}
    >
      Cancel order
    </Button>
  );
}`;

export const toastFamily: FamilyContent = {
  slug: "toast",
  intro: (
    <>
      <p>
        A toast is a short message that rises at the bottom of the screen after
        something happened, such as Address saved. It sits at the bottom centre
        of a phone and the bottom right of a wide screen.
      </p>
      <p>
        It can be plain or carry a status: success, warning or error. It leaves
        by itself after 5 seconds, 10 with an action, while an error stays until
        it is closed.
      </p>
    </>
  ),
  tryIt: (
    <>
      Press any button below to raise its toast. Point at a toast to hold it, or
      press F6 to move focus to the toasts.
    </>
  ),
  states: <ToastStates />,
  usage: {
    prose: (
      <>
        <p>
          Put one <Code>ToastProvider</Code> around your app, inside a client
          component. Any component under it calls <Code>useToast</Code> and
          raises a toast with <Code>add</Code>. Calling <Code>useToast</Code>{" "}
          with no provider above it throws.
        </p>
        <p>
          At most three show at once, the newest at the bottom. A status toast
          is read out with its status name before its title, and an error is
          read out at once.
        </p>
      </>
    ),
    code: usage,
    label: "Using ToastProvider and useToast",
  },
  props: [
    {
      component: "ToastProvider",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description:
            "Required. Your app, or the part of it that raises toasts.",
        },
        {
          name: "typeNames",
          type: "{ success, warning, error }",
          description:
            "The status names read before a title, each a string. Success, Warning and Error unless you translate them.",
        },
        {
          name: "regionName",
          type: "string",
          description:
            "Names the region that holds the toasts. Notifications unless you translate it.",
        },
        {
          name: "closeName",
          type: "string",
          description:
            "Names each close button. Close unless you translate it.",
        },
        {
          name: "classNames",
          type: "{ viewport, toast, mark, content, title, typeName, description, action, close }",
          description: "Classes for each part, each a string.",
        },
      ],
    },
    {
      component: "useToast",
      note: (
        <>
          <Code>useToast()</Code> returns <Code>add</Code>.{" "}
          <Code>add(options)</Code> raises a toast and returns its id, a string.
          These are its options.
        </>
      ),
      props: [
        {
          name: "title",
          type: "string",
          description: "Required. What happened.",
        },
        {
          name: "description",
          type: "string",
          description: "A line under the title, in grey.",
        },
        {
          name: "type",
          type: '"success" | "warning" | "error"',
          description:
            "Its status, marked by a corner triangle and read out as its name. An error stays until closed.",
        },
        {
          name: "action",
          type: "{ label: string; onClick: () => void }",
          description:
            "A button under the description. Pressing it runs onClick and closes the toast. A toast with an action stays 10 seconds, unless it is an error.",
        },
      ],
    },
  ],
  keyboard: {
    rows: [
      { keys: ["F6"], does: "Moves focus to the toasts." },
      {
        keys: ["Tab", "Shift+Tab"],
        does: "Moves between each toast, its action and its close button.",
      },
    ],
  },
};
