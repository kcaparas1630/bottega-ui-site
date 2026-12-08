import type { CSSProperties } from "react";
import { type Theme, themeVariables } from "bottega-ui/tokens";
import { contrastVerdict } from "./colour";
import {
  type ColourField,
  fontFamilies,
  houseSettings,
  type Settings,
} from "./settings";

function changedColour(settings: Settings, field: ColourField) {
  const value = settings.colours[field].toLowerCase();

  return value === houseSettings.colours[field] ? undefined : value;
}

function isNamed(part: object) {
  return Object.keys(part).length > 0;
}

export function themeOf(settings: Settings): Theme {
  const colour = (field: ColourField) => changedColour(settings, field);
  const text: NonNullable<Theme["text"]> = {};
  const background: NonNullable<Theme["background"]> = {};
  const border: NonNullable<Theme["border"]> = {};
  const colours: NonNullable<Theme["colours"]> = {};
  const theme: Theme = {};

  const textColour = colour("text.colour");
  const mutedColour = colour("text.mutedColour");
  const page = colour("background.page");
  const panel = colour("background.panel");
  const edge = colour("border.colour");
  const primary = colour("colours.primary");
  const error = colour("colours.error");

  if (textColour) text.colour = textColour;
  if (mutedColour) text.mutedColour = mutedColour;
  if (settings.typeface !== houseSettings.typeface) {
    text.fontFamily = settings.typeface;
  }

  if (page) background.page = page;
  if (panel) background.panel = panel;
  if (edge) border.colour = edge;
  if (settings.radius !== houseSettings.radius) border.radius = settings.radius;
  if (primary) colours.primary = primary;
  if (error) colours.error = error;

  if (isNamed(text)) theme.text = text;
  if (isNamed(background)) theme.background = background;
  if (isNamed(border)) theme.border = border;
  if (isNamed(colours)) theme.colours = colours;
  if (settings.motion !== houseSettings.motion) theme.motion = settings.motion;

  return theme;
}

function themeTokens(settings: Settings) {
  const result = themeVariables(themeOf(settings), { fontFamilies });

  if (!result.accepted) {
    throw new Error(
      `The token editor made a Theme the package refused: ${result.refusals
        .map((refusal) => `${refusal.field} ${refusal.reason}`)
        .join("; ")}`,
    );
  }

  return result.variables;
}

export function changedTokens(settings: Settings) {
  return Object.entries(themeTokens(settings));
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
  return themeTokens(settings);
}

const graphicContrastMinimum = 3;

export function contrastChecks(settings: Settings) {
  const tokens = themeTokens(settings);
  const { colours } = settings;
  const text = colours["text.colour"];
  const panel = colours["background.panel"];
  const page = colours["background.page"];
  const onBoth = (colour: string, minimum?: number) => ({
    panel: contrastVerdict(colour, panel, minimum),
    page: contrastVerdict(colour, page, minimum),
  });

  return {
    labelOnPrimary: contrastVerdict(
      tokens["--color-on-yellow"] ?? text,
      colours["colours.primary"],
    ),
    labelOnError: contrastVerdict(
      tokens["--color-on-red"] ?? panel,
      colours["colours.error"],
    ),
    text: onBoth(text),
    mutedText: onBoth(colours["text.mutedColour"]),
    border: onBoth(colours["border.colour"], graphicContrastMinimum),
    error: onBoth(colours["colours.error"]),
  };
}
