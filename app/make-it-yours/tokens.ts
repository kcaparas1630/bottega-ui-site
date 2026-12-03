/**
 * The tokens the playground can change, and only those. Each one is read by
 * the components' own classes in bottega-ui/styles.css, so changing it
 * restyles them:
 *
 * - --color-line-yellow and --color-yellow-deep: the primary Button, its
 *   hover, the Stepper's travelled line and done stops, text selection.
 * - --color-sign-ink: text, every 2px border, checked and pressed fills,
 *   the focus ring.
 * - --color-stone-ground: hover and highlighted fills.
 * - --color-panel-white: the fill of every control and text on ink.
 * - --font-house: the family every component sets.
 * - --radius-control: the corners of buttons, inputs, checkboxes and the
 *   Stepper. Round parts (Switch, Radio, Stepper stops) stay round.
 * - --motion-* and --ease-arrive: every transition and arrival.
 */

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

export type Motion = "house" | "calmer" | "off";

/** The motion tokens each setting changes. House changes none. */
const motionTokens: Record<Motion, Record<string, string>> = {
  house: {},
  calmer: {
    "--motion-depart": "100ms",
    "--motion-quick": "200ms",
    "--motion-travel": "720ms",
    "--motion-arrive": "360ms",
    "--motion-return": "360ms",
    "--motion-shake": "360ms",
    "--motion-arrive-from": "0.92",
    "--motion-arrow-depart": "2px",
    "--motion-shake-reach": "3px",
    "--motion-shake-settle": "2px",
    "--ease-arrive": "cubic-bezier(0.22, 1, 0.36, 1)",
  },
  off: {
    "--motion-depart": "0ms",
    "--motion-quick": "0ms",
    "--motion-travel": "0ms",
    "--motion-arrive": "0ms",
    "--motion-return": "0ms",
    "--motion-shake": "0ms",
    "--motion-arrive-from": "1",
    "--motion-arrow-depart": "0px",
    "--motion-shake-reach": "0px",
    "--motion-shake-settle": "0px",
  },
};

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

export function isHex(value: string) {
  return /^#[0-9a-f]{6}$/i.test(value);
}

function channels(hex: string) {
  return [1, 3, 5].map((start) =>
    Number.parseInt(hex.slice(start, start + 2), 16),
  );
}

function toHex(values: number[]) {
  return `#${values
    .map((value) => Math.round(value).toString(16).padStart(2, "0"))
    .join("")}`;
}

/** The hover shade of a forward colour: about as much deeper as the house one. */
export function deeper(hex: string) {
  return toHex(channels(hex).map((value) => value * 0.875));
}

function luminance(hex: string) {
  const [red, green, blue] = channels(hex).map((value) => {
    const share = value / 255;
    return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** A typed colour as a lowercase #rrggbb, or null if it is not one. A missing # is added. */
export function parseHex(typed: string): string | null {
  const trimmed = typed.trim();
  const hex = trimmed.startsWith("#") ? trimmed : `#${trimmed}`;
  return isHex(hex) ? hex.toLowerCase() : null;
}

/** The smallest contrast WCAG AA asks of body-size text. */
export const textContrastMinimum = 4.5;

/**
 * How one colour reads on another: the ratio written as "4.4:1", rounded
 * down so it never looks better than it is, and whether text passes.
 */
export function contrastVerdict(
  foreground: string,
  background: string,
  minimum = textContrastMinimum,
) {
  const value = contrast(foreground, background);
  return {
    ratio: `${(Math.floor(value * 10) / 10).toFixed(1)}:1`,
    passes: value >= minimum,
  };
}

/** The WCAG contrast ratio of two colours, from 1 to 21. */
export function contrast(one: string, two: string) {
  const [lighter, darker] = [luminance(one), luminance(two)].sort(
    (a, b) => b - a,
  );
  return (lighter + 0.05) / (darker + 0.05);
}

/** Only the tokens that differ from the house, in the order a host reads them. */
export function changedTokens(settings: Settings): [string, string][] {
  const changed: [string, string][] = [];
  const { colours } = settings;
  const accent = colours["--color-line-yellow"].toLowerCase();
  if (accent !== houseColours["--color-line-yellow"]) {
    changed.push(["--color-line-yellow", accent]);
    changed.push(["--color-yellow-deep", deeper(accent)]);
  }
  for (const token of [
    "--color-sign-ink",
    "--color-stone-ground",
    "--color-panel-white",
  ] as const) {
    const value = colours[token].toLowerCase();
    if (value !== houseColours[token]) changed.push([token, value]);
  }
  if (settings.typeface !== "house") {
    const face = typefaces.find((each) => each.value === settings.typeface);
    if (face) changed.push(["--font-house", face.stack]);
  }
  if (settings.corner !== "4px") {
    changed.push(["--radius-control", settings.corner]);
  }
  changed.push(...Object.entries(motionTokens[settings.motion]));
  return changed;
}

/** The override a host puts after the package's stylesheet. */
export function overrideCss(settings: Settings) {
  const changed = changedTokens(settings);
  const lines = [`@import "tailwindcss";`, `@import "bottega-ui/styles.css";`];
  if (changed.length === 0) {
    return [
      ...lines,
      "",
      "/* Nothing changed yet: these are the house values. */",
    ].join("\n");
  }
  return [
    ...lines,
    "",
    ":root {",
    ...changed.map(([token, value]) => `  ${token}: ${value};`),
    "}",
  ].join("\n");
}

/**
 * Tokens the stylesheet derives from others on :root. A host's :root override
 * recomputes them; the preview sits below :root, so it declares them again to
 * behave the same.
 */
const derived: Record<string, string> = {
  "--motion-arrive-delay": "calc(var(--motion-travel) * 0.78)",
  "--animate-stop-arrive":
    "stop-arrive var(--motion-arrive) var(--ease-arrive) both",
  "--animate-mark-arrive":
    "mark-arrive var(--motion-arrive) var(--ease-arrive) both",
  "--animate-field-shake": "field-shake var(--motion-shake) linear",
};

/** The custom properties set on the preview, so only it restyles. */
export function previewProperties(settings: Settings) {
  const properties: Record<string, string> = { ...derived };
  for (const [token, value] of changedTokens(settings)) {
    properties[token] = value;
  }
  return properties;
}
