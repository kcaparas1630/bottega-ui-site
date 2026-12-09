// PROTOTYPE, throw away. Draft copy for the home page story; Kent reviews
// every word before anything here reaches main.
import {
  type FamilySlug,
  componentCount,
  familyCount,
} from "@/shared/site-map";

export const stops = {
  states: {
    heading: "The states.",
    body: [
      "Every component is drawn in every state: hover, focus, pressed, disabled and mixed.",
      "Tab through the group and press.",
    ],
  },
  motion: {
    heading: "The motion.",
    body: [
      "Moving between steps travels; it does not jump.",
      "The timing ships with the package, and reduced motion turns it off.",
    ],
  },
  keyboard: {
    heading: "The keyboard.",
    body: [
      "Put the mouse down. Type a country, then choose it with the arrow keys and Enter.",
      "Every component is tested this way in a real browser.",
    ],
  },
  set: {
    heading: "The set.",
    body: [
      `${String(familyCount)} families, ${String(componentCount)} components.`,
      "A small set, each one finished.",
    ],
  },
  numbers: { heading: "The numbers." },
  limits: { heading: "What it does not do." },
  start: {
    heading: "The start.",
    body: [
      "It needs React 19 and Tailwind CSS v4.",
      "Three steps to install, and one command to upgrade.",
    ],
  },
  close: { heading: "Start with one install." },
} as const;

export const extraLimit = {
  title: "A small set",
  detail: `${String(componentCount)} components, not hundreds.`,
};

export const familyLines: readonly {
  name: string;
  slugs: readonly FamilySlug[];
}[] = [
  {
    name: "Forms",
    slugs: [
      "button",
      "field",
      "textarea",
      "select",
      "combobox",
      "checkbox",
      "radio-group",
      "switch",
    ],
  },
  {
    name: "Structure",
    slugs: [
      "stepper",
      "list",
      "carousel",
      "tabs",
      "breadcrumbs",
      "pager",
      "accordion",
      "table",
      "code-block",
    ],
  },
  {
    name: "Overlays",
    slugs: ["dialog", "sheet", "popover", "tooltip", "menu", "toast"],
  },
];

export const startSteps = [
  {
    heading: "Install it.",
    command: "npm install bottega-ui",
  },
  {
    heading: "Add the stylesheet.",
    code: `/* app/globals.css */
@import "tailwindcss";
@import "bottega-ui/styles.css";`,
  },
  {
    heading: "Use a component.",
    code: `"use client";
import { Switch } from "bottega-ui";

<Switch label="Gift wrap" />`,
  },
  {
    heading: "Upgrade with one command.",
    command: "npm update bottega-ui",
  },
] as const;
