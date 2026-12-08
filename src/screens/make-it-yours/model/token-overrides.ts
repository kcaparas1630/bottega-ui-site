import { type Theme, themeVariables } from "bottega-ui/tokens";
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

export type ThemeResult = ReturnType<typeof themeVariables>;

export type TokenValue = [string, string];

export type ColourNote = { text: string; under: boolean };

export function themeResult(settings: Settings): ThemeResult {
  return themeVariables(themeOf(settings), { fontFamilies });
}

export function changedTokens(settings: Settings): TokenValue[] {
  const result = themeResult(settings);

  return result.accepted ? Object.entries(result.variables) : [];
}

export function overrideCss(changed: readonly TokenValue[]) {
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

function sentence(reason: string) {
  return reason.endsWith(".") ? reason : `${reason}.`;
}

export function colourNotes(result: ThemeResult) {
  const notes: Partial<Record<string, ColourNote>> = {};

  if (!result.accepted) {
    for (const refusal of result.refusals) {
      const earlier = notes[refusal.field]?.text;
      const text = sentence(refusal.reason);

      notes[refusal.field] = {
        under: true,
        text: earlier ? `${earlier} ${text}` : text,
      };
    }

    return notes;
  }

  for (const fix of result.fixes) {
    notes[fix.field] = {
      under: false,
      text: `The package moves it from ${fix.from} to ${fix.to}, to reach the 4.5:1 words need.`,
    };
  }

  return notes;
}
