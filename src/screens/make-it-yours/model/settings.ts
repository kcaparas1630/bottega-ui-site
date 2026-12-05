export type ColourToken =
  | "--color-line-yellow"
  | "--color-sign-ink"
  | "--color-stone-ground"
  | "--color-panel-white";

export type Colours = Record<ColourToken, string>;

export const houseColours: Colours = {
  "--color-line-yellow": "#f2b90c",
  "--color-sign-ink": "#171715",
  "--color-stone-ground": "#ecece6",
  "--color-panel-white": "#ffffff",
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

export const corners = [
  { value: "0px", label: "Square, 0px" },
  { value: "4px", label: "House, 4px" },
  { value: "8px", label: "Softer, 8px" },
  { value: "12px", label: "Round, 12px" },
] as const;

export type Corner = (typeof corners)[number]["value"];

export const motions = [
  { value: "house", label: "House", help: "Depart, travel, arrive" },
  { value: "calmer", label: "Calmer", help: "Slower, and no overshoot" },
  { value: "off", label: "Off", help: "Every change is instant" },
] as const;

export type Motion = (typeof motions)[number]["value"];

export type Settings = {
  colours: Colours;
  typeface: Typeface;
  corner: Corner;
  motion: Motion;
};

export const houseSettings: Settings = {
  colours: houseColours,
  typeface: "house",
  corner: "4px",
  motion: "house",
};

export function typefaceOf(value: string) {
  return typefaces.find((typeface) => typeface.value === value);
}

export function cornerOf(value: string) {
  return corners.find((corner) => corner.value === value);
}

export function motionOf(value: string) {
  return motions.find((motion) => motion.value === value);
}
