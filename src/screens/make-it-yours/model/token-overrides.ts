import { type Theme, themeVariables } from "bottega-ui/tokens";
import { mixHex } from "./colour";
import {
  type ColourField,
  colourLabels,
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

export type Suggestion = {
  field: ColourField;
  colour: string;
  action: string;
};

export type ColourNote = {
  text: string;
  under: boolean;
  suggestion?: Suggestion;
};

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

const searchSteps = 7;

const towards = [
  { colour: "#000000", word: "darker" },
  { colour: "#ffffff", word: "lighter" },
] as const;

type Toward = (typeof towards)[number];

function refusedFields(result: ThemeResult) {
  return new Set(
    result.accepted ? [] : result.refusals.map(({ field }) => field),
  );
}

function withColour(settings: Settings, field: ColourField, value: string) {
  return { ...settings, colours: { ...settings.colours, [field]: value } };
}

function isColourField(field: string): field is ColourField {
  return Object.hasOwn(houseSettings.colours, field);
}

function isChanged(settings: Settings, field: ColourField) {
  return settings.colours[field] !== houseSettings.colours[field];
}

const colourFields = Object.keys(houseSettings.colours).filter(isColourField);

type Reads = (result: ThemeResult) => boolean;

function closestToward(
  settings: Settings,
  field: ColourField,
  toward: Toward,
  reads: Reads,
) {
  const value = settings.colours[field];
  const resultAt = (amount: number) =>
    themeResult(
      withColour(settings, field, mixHex(value, toward.colour, amount)),
    );

  if (!reads(resultAt(1))) return undefined;

  let far = 1;
  let near = 0;

  for (let step = 0; step < searchSteps; step += 1) {
    const middle = (far + near) / 2;

    if (reads(resultAt(middle))) far = middle;
    else near = middle;
  }

  const colour = mixHex(value, toward.colour, far);
  const result = resultAt(far);
  const fix = result.accepted
    ? result.fixes.find((each) => each.field === field)
    : undefined;

  return { amount: far, colour: fix?.to ?? colour, word: toward.word };
}

function nearestReadable(settings: Settings, field: ColourField, reads: Reads) {
  const found = towards
    .map((toward) => closestToward(settings, field, toward, reads))
    .filter((each) => each !== undefined)
    .sort((one, other) => one.amount - other.amount);

  return found.at(0);
}

function isDarker(from: string, to: string) {
  const sum = (hex: string) =>
    [1, 3, 5].reduce(
      (total, start) =>
        total + Number.parseInt(hex.slice(start, start + 2), 16),
      0,
    );

  return sum(to) < sum(from);
}

type Nearest = NonNullable<ReturnType<typeof nearestReadable>>;

function changedFixes(settings: Settings) {
  const fixes = new Map<ColourField, Nearest>();

  for (const field of colourFields) {
    if (!isChanged(settings, field)) continue;

    const nearest = nearestReadable(
      settings,
      field,
      (result) => result.accepted,
    );

    if (nearest) fixes.set(field, nearest);
  }

  return fixes;
}

function elsewhere(
  field: ColourField,
  colour: string,
  text: string,
): ColourNote {
  return {
    under: true,
    text,
    suggestion: {
      field,
      colour,
      action: `Set ${colourLabels[field]} to ${colour}`,
    },
  };
}

function fixElsewhere(
  settings: Settings,
  field: string,
  fixes: ReadonlyMap<ColourField, Nearest>,
): ColourNote | undefined {
  const clears = (result: ThemeResult) => !refusedFields(result).has(field);
  const changed = colourFields.filter(
    (each) => each !== field && isChanged(settings, each),
  );

  for (const [other, nearest] of fixes) {
    if (other === field) continue;

    const label = colourLabels[other];

    return elsewhere(
      other,
      nearest.colour,
      `Hard to read with the ${label} colour you changed. Try ${nearest.colour} for ${label}, the nearest ${nearest.word} colour that fixes it.`,
    );
  }

  for (const other of changed) {
    const nearest = nearestReadable(settings, other, clears);

    if (nearest) {
      const label = colourLabels[other];

      return elsewhere(
        other,
        nearest.colour,
        `Hard to read with the ${label} colour you changed. Try ${nearest.colour} for ${label}, the nearest ${nearest.word} colour that fixes this row.`,
      );
    }
  }

  for (const other of changed) {
    const house = houseSettings.colours[other];

    if (clears(themeResult(withColour(settings, other, house)))) {
      const label = colourLabels[other];

      return elsewhere(
        other,
        house,
        `Hard to read with the ${label} colour you changed. Try putting ${label} back to ${house}.`,
      );
    }
  }

  return undefined;
}

function ownFix(
  settings: Settings,
  field: ColourField,
  fixes: ReadonlyMap<ColourField, Nearest>,
) {
  const nearest =
    fixes.get(field) ??
    nearestReadable(
      settings,
      field,
      (result) => !refusedFields(result).has(field),
    );

  if (!nearest) return undefined;

  return {
    under: true,
    text: `Text is hard to read with this colour. Try ${nearest.colour}, the nearest ${nearest.word} colour that reads.`,
    suggestion: {
      field,
      colour: nearest.colour,
      action: `Use ${nearest.colour}`,
    },
  };
}

function refusedNote(
  settings: Settings,
  field: string,
  fixes: ReadonlyMap<ColourField, Nearest>,
): ColourNote {
  const named = isColourField(field) ? field : undefined;
  const changedHere = named ? isChanged(settings, named) : false;
  const fallback = {
    under: true,
    text: "Text is hard to read with this colour. Reset puts back colours that read.",
  };

  if (changedHere && named) return ownFix(settings, named, fixes) ?? fallback;

  return (
    fixElsewhere(settings, field, fixes) ??
    (named ? ownFix(settings, named, fixes) : undefined) ??
    fallback
  );
}

function refusedNotes(settings: Settings, refused: ReadonlySet<string>) {
  const fixes = changedFixes(settings);
  const notes: Partial<Record<string, ColourNote>> = {};

  for (const [field, nearest] of fixes) {
    notes[field] = {
      under: true,
      text: `This colour makes the marked text hard to read. Try ${nearest.colour}, the nearest ${nearest.word} colour that fixes it.`,
      suggestion: {
        field,
        colour: nearest.colour,
        action: `Use ${nearest.colour}`,
      },
    };
  }

  for (const field of refused) {
    notes[field] = refusedNote(settings, field, fixes);
  }

  return notes;
}

export function colourNotes(settings: Settings) {
  const result = themeResult(settings);

  if (!result.accepted) return refusedNotes(settings, refusedFields(result));

  const notes: Partial<Record<string, ColourNote>> = {};

  for (const fix of result.fixes) {
    notes[fix.field] = {
      under: false,
      text: `${fix.from} makes text a little hard to read, so the preview and the CSS use ${fix.to}, a little ${isDarker(fix.from, fix.to) ? "darker" : "lighter"}.`,
    };
  }

  return notes;
}

export type RefusalSummary = {
  marked: number;
  oneFix: Suggestion | undefined;
};

export function refusalSummary(
  notes: Readonly<Partial<Record<string, ColourNote>>>,
): RefusalSummary {
  const marked = Object.values(notes).filter((note) => note?.under);
  const fixes = new Map(
    marked.flatMap((note) =>
      note?.suggestion
        ? [
            [
              `${note.suggestion.field} ${note.suggestion.colour}`,
              note.suggestion,
            ],
          ]
        : [],
    ),
  );
  const everyRowHasOne = marked.every((note) => note?.suggestion);

  return {
    marked: marked.length,
    oneFix:
      everyRowHasOne && fixes.size === 1 ? [...fixes.values()][0] : undefined,
  };
}
