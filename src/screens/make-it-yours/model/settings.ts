export type ColourField =
  | "text.colour"
  | "text.mutedColour"
  | "background.page"
  | "background.panel"
  | "border.colour"
  | "colours.primary"
  | "colours.error";

export type Colours = Record<ColourField, string>;

export const colourLabels: Readonly<Record<ColourField, string>> = {
  "text.colour": "Text",
  "text.mutedColour": "Muted text",
  "background.page": "Page",
  "background.panel": "Panel",
  "border.colour": "Border",
  "colours.primary": "Primary",
  "colours.error": "Error",
};

export const houseColours: Colours = {
  "text.colour": "#171715",
  "text.mutedColour": "#55554e",
  "background.page": "#ecece6",
  "background.panel": "#ffffff",
  "border.colour": "#171715",
  "colours.primary": "#f2b90c",
  "colours.error": "#b01e14",
};

export const typefaces = [
  {
    value: "house",
    label: "Schibsted Grotesk, the house face",
    stack: `"Schibsted Grotesk", system-ui, sans-serif`,
  },
  {
    value: "system",
    label: "The system face",
    stack: `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`,
  },
  {
    value: "serif",
    label: "A serif",
    stack: `Georgia, "Times New Roman", serif`,
  },
] as const;

export type Typeface = (typeof typefaces)[number]["value"];

export const fontFamilies: Readonly<Record<string, string>> =
  Object.fromEntries(typefaces.map((face) => [face.value, face.stack]));

export const radii = [
  { value: 0, label: "Square, 0px" },
  { value: 4, label: "House, 4px" },
  { value: 8, label: "Softer, 8px" },
  { value: 12, label: "Round, 12px" },
] as const;

export type Radius = (typeof radii)[number]["value"];

export const motions = [
  { value: "default", label: "Default", help: "Depart, travel, arrive" },
  { value: "reduced", label: "Reduced", help: "Slower, and no overshoot" },
] as const;

export type Motion = (typeof motions)[number]["value"];

export type Settings = {
  colours: Colours;
  typeface: Typeface;
  radius: Radius;
  motion: Motion;
};

export const houseSettings: Settings = {
  colours: houseColours,
  typeface: "house",
  radius: 4,
  motion: "default",
};

export function typefaceOf(value: string) {
  return typefaces.find((typeface) => typeface.value === value);
}

export function radiusOf(value: string) {
  return radii.find((radius) => String(radius.value) === value);
}

export function motionOf(value: string) {
  return motions.find((motion) => motion.value === value);
}
