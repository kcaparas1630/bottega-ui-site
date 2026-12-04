export const stylesheet = `/* app/globals.css */
@import "tailwindcss";
@import "bottega-ui/styles.css";`;

export const usage = `// app/checkout/gift-options.tsx
"use client";

import { Switch } from "bottega-ui";

export function GiftOptions() {
  return <Switch label="Gift wrap" help="Brown paper, no plastic" />;
}`;

export const overrides = `<Button className="w-full">Continue</Button>

<Switch
  label="Gift wrap"
  classNames={{ labelText: "text-lg" }}
/>`;
