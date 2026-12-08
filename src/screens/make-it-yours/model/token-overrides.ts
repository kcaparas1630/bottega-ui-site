import type { CSSProperties } from "react";
import { contrastVerdict, deeper } from "./colour";
import {
  type Colours,
  houseColours,
  type Motion,
  type Settings,
  typefaceOf,
} from "./settings";

type Token = `--${string}`;

type TokenValue = [Token, string];

const motionTokens: Record<Motion, readonly TokenValue[]> = {
  house: [],
  calmer: [
    ["--motion-depart", "100ms"],
    ["--motion-quick", "200ms"],
    ["--motion-travel", "720ms"],
    ["--motion-arrive", "360ms"],
    ["--motion-return", "360ms"],
    ["--motion-shake", "360ms"],
    ["--motion-arrive-from", "0.92"],
    ["--motion-arrow-depart", "2px"],
    ["--motion-shake-reach", "3px"],
    ["--motion-shake-settle", "2px"],
    ["--ease-arrive", "cubic-bezier(0.22, 1, 0.36, 1)"],
  ],
  off: [
    ["--motion-depart", "0ms"],
    ["--motion-quick", "0ms"],
    ["--motion-travel", "0ms"],
    ["--motion-arrive", "0ms"],
    ["--motion-return", "0ms"],
    ["--motion-shake", "0ms"],
    ["--motion-arrive-from", "1"],
    ["--motion-arrow-depart", "0px"],
    ["--motion-shake-reach", "0px"],
    ["--motion-shake-settle", "0px"],
  ],
};

const tokensDerivedOnRoot: Record<Token, string> = {
  "--motion-arrive-delay": "calc(var(--motion-travel) * 0.78)",
  "--animate-stop-arrive":
    "stop-arrive var(--motion-arrive) var(--ease-arrive) both",
  "--animate-mark-arrive":
    "mark-arrive var(--motion-arrive) var(--ease-arrive) both",
  "--animate-field-shake": "field-shake var(--motion-shake) linear",
};

const plainColourTokens = [
  "--color-sign-ink",
  "--color-stone-ground",
  "--color-panel-white",
] as const;

function changedColours(colours: Colours): TokenValue[] {
  const changed: TokenValue[] = [];
  const forward = colours["--color-line-yellow"].toLowerCase();

  if (forward !== houseColours["--color-line-yellow"]) {
    changed.push(
      ["--color-line-yellow", forward],
      ["--color-yellow-deep", deeper(forward)],
    );
  }

  for (const token of plainColourTokens) {
    const value = colours[token].toLowerCase();

    if (value !== houseColours[token]) changed.push([token, value]);
  }

  return changed;
}

export function changedTokens(settings: Settings): TokenValue[] {
  const changed = changedColours(settings.colours);
  const typeface = typefaceOf(settings.typeface);

  if (settings.typeface !== "house" && typeface) {
    changed.push(["--font-house", typeface.stack]);
  }

  if (settings.corner !== "4px") {
    changed.push(["--radius-control", settings.corner]);
  }

  return [...changed, ...motionTokens[settings.motion]];
}

export function overrideCss(settings: Settings) {
  const changed = changedTokens(settings);
  const imports = [
    `@import "tailwindcss";`,
    `@import "bottega-ui/styles.css";`,
    "",
  ];

  if (changed.length === 0) {
    return [
      ...imports,
      "/* Nothing changed yet: these are the house values. */",
    ].join("\n");
  }

  return [
    ...imports,
    ":root {",
    ...changed.map(([token, value]) => `  ${token}: ${value};`),
    "}",
  ].join("\n");
}

export function previewProperties(settings: Settings): CSSProperties {
  return {
    ...tokensDerivedOnRoot,
    ...Object.fromEntries(changedTokens(settings)),
  };
}

export function contrastChecks(colours: Colours) {
  const ink = colours["--color-sign-ink"];

  return {
    labelOnForward: contrastVerdict(ink, colours["--color-line-yellow"]),
    inkOnSurface: contrastVerdict(ink, colours["--color-panel-white"]),
    inkOnGround: contrastVerdict(ink, colours["--color-stone-ground"]),
  };
}
