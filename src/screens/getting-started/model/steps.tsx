import type { ReactNode } from "react";

export type Step = {
  id: string;
  heading: string;
  body: ReactNode;
  code?: { code: string; label: string };
  command?: { command: string; label: string };
};

const stylesheet = `/* app/globals.css */
@import "tailwindcss";
@import "bottega-ui/styles.css";`;

const usage = `// app/checkout/gift-options.tsx
"use client";

import { Switch } from "bottega-ui";

export function GiftOptions() {
  return <Switch label="Gift wrap" help="Brown paper, no plastic" />;
}`;

const overrides = `<Button className="w-full">Continue</Button>

<Switch
  label="Gift wrap"
  classNames={{ labelText: "text-lg" }}
/>`;

export const introduction =
  "bottega-ui needs React 19 or later and Tailwind CSS v4. It takes three steps to install, and one command to upgrade.";

export const steps: readonly Step[] = [
  {
    id: "install",
    heading: "Install the package.",
    body: <p>It brings its own fonts, colours and motion with it.</p>,
    command: {
      command: "npm install bottega-ui",
      label: "the install command",
    },
  },
  {
    id: "stylesheet",
    heading: "Add the stylesheet.",
    body: (
      <p>
        Import it once, after Tailwind, in the CSS file your app already loads.
        Tailwind then finds the classes the components use.
      </p>
    ),
    code: { code: stylesheet, label: "Adding the stylesheet" },
  },
  {
    id: "use",
    heading: "Use a component.",
    body: (
      <p>
        In the Next.js App Router, use the components from a file that starts
        with{" "}
        <code className="font-mono text-sign-ink">&quot;use client&quot;</code>,
        since they respond to the keyboard and the pointer.
      </p>
    ),
    code: { code: usage, label: "Using a component" },
  },
  {
    id: "change",
    heading: "Change how one looks.",
    body: (
      <p>
        Classes you pass in{" "}
        <code className="font-mono text-sign-ink">className</code> win over the
        package&apos;s own. Components made of several parts take{" "}
        <code className="font-mono text-sign-ink">classNames</code>, with one
        entry for each part.
      </p>
    ),
    code: { code: overrides, label: "Changing how a component looks" },
  },
  {
    id: "upgrade",
    heading: "Upgrade it.",
    body: (
      <p>
        Fixes and new states arrive with a version bump, in every app that uses
        the package. Each release says what changed and what, if anything, you
        need to rename.
      </p>
    ),
    command: { command: "npm update bottega-ui", label: "the update command" },
  },
  {
    id: "eject",
    heading: "Eject one, when you must.",
    body: (
      <p>
        Taking a single component&apos;s source into your app, while the others
        keep upgrading, will be one command with the shadcn command-line tool.
        That registry is not published yet.
      </p>
    ),
  },
];
