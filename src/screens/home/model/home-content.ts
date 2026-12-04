export const lookalikes = [
  { app: "Ledgerly", button: "bg-[#2563eb]", radius: "rounded-lg" },
  { app: "Notebase", button: "bg-[#1d4ed8]", radius: "rounded-md" },
  { app: "Shipwise", button: "bg-[#4f46e5]", radius: "rounded-lg" },
] as const;

export const promises = [
  {
    heading: "Designed to the last state.",
    body: "Hover, focus, pressed, disabled, invalid, loading, mixed. Every state is drawn on purpose, never left to the browser or to whatever the other states happen to produce.",
    demo: "states",
    slot: "min-h-[19rem]",
  },
  {
    heading: "Motion that means something.",
    body: "The line travels, the stop arrives, going back returns quicker than it left. Nothing moves to decorate. With reduced motion every change is instant, and still clear.",
    demo: "motion",
    slot: "min-h-[9.5rem]",
  },
  {
    heading: "Accessible, and proven.",
    body: "Every component is driven by keyboard in a real browser and scanned for accessibility before it ships.",
    demo: "forward",
    slot: "min-h-[8.5rem]",
  },
] as const;

export const usage = `/* app.css */
@import "tailwindcss";
@import "bottega-ui/styles.css";

/* checkout.tsx */
import { Switch } from "bottega-ui";

<Switch label="Gift wrap" />`;

export const upgradeSteps = [
  {
    heading: "Install it.",
    body: "One package, one stylesheet. Your app gets the whole house language at once.",
    command: "npm install bottega-ui",
    label: "the install command",
  },
  {
    heading: "Upgrade it.",
    body: "Fixes and new states arrive in every app that uses it, with a version bump, not a merge.",
    command: "npm update bottega-ui",
    label: "the update command",
  },
  {
    heading: "Eject one, when you must.",
    body: "Props and your own classes cover most changes. For the rest, you will be able to take one component's source and keep upgrading all the others. The registry that makes this one command is coming next.",
    command: null,
    label: null,
  },
] as const;

export const limits = [
  {
    title: "No dark theme yet",
    detail:
      "The house language has one theme today; a dark one has not been designed.",
  },
  {
    title: "No dialog, popover or tooltip yet",
    detail:
      "Overlays and navigation come in the next release: dialog, popover, tooltip, tabs, menu and more.",
  },
  {
    title: "React and Tailwind CSS v4 only",
    detail: "It assumes both and nothing more about your app.",
  },
] as const;
