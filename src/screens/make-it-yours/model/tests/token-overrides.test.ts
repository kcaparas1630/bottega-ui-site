import { houseSettings, type Settings } from "../settings";
import {
  changedTokens,
  colourNotes,
  overrideCss,
  themeOf,
  themeResult,
} from "../token-overrides";

function withColour(field: keyof Settings["colours"], value: string) {
  return {
    ...houseSettings,
    colours: { ...houseSettings.colours, [field]: value },
  };
}

test("the house settings make an empty Theme and change nothing", () => {
  expect(themeOf(houseSettings)).toEqual({});
  expect(changedTokens(houseSettings)).toEqual([]);
  expect(overrideCss(changedTokens(houseSettings))).toBe(
    [
      '@import "tailwindcss";',
      '@import "bottega-ui/styles.css";',
      "",
      "/* Nothing changed yet: these are the house values. */",
    ].join("\n"),
  );
});

test("the Theme names only the fields that left the house values", () => {
  const settings: Settings = {
    ...withColour("colours.primary", "#1d4ed8"),
    typeface: "serif",
    radius: 8,
    motion: "reduced",
  };

  expect(themeOf(settings)).toEqual({
    colours: { primary: "#1d4ed8" },
    text: { fontFamily: "serif" },
    border: { radius: 8 },
    motion: "reduced",
  });
});

test("the package works out the hover shade and the label of a new primary colour", () => {
  const changed = Object.fromEntries(
    changedTokens(withColour("colours.primary", "#1d4ed8")),
  );

  expect(changed["--color-line-yellow"]).toBe("#1d4ed8");
  expect(changed["--color-yellow-deep"]).toBeDefined();
  expect(changed["--color-on-yellow"]).toBeDefined();
});

test("writes the package's variables into :root", () => {
  const settings: Settings = { ...houseSettings, radius: 8, typeface: "serif" };

  expect(overrideCss(changedTokens(settings))).toBe(
    [
      '@import "tailwindcss";',
      '@import "bottega-ui/styles.css";',
      "",
      ":root {",
      '  --font-house: Georgia, "Times New Roman", serif;',
      "  --radius-control: 8px;",
      "  --radius-panel: 12px;",
      "  --radius-tag: 6px;",
      "}",
    ].join("\n"),
  );
});

test("reduced motion slows the components and restates what the stylesheet works out", () => {
  const changed = Object.fromEntries(
    changedTokens({ ...houseSettings, motion: "reduced" }),
  );

  expect(changed["--motion-travel"]).toBe("720ms");
  expect(changed["--motion-arrive-delay"]).toBe(
    "calc(var(--motion-travel) * 0.78)",
  );
});

test("the house settings pass with nothing to fix", () => {
  const result = themeResult(houseSettings);

  expect(result.outcome).toBe("passed");
  expect(colourNotes(houseSettings)).toEqual({});
});

test("says in plain words where a colour a little short was moved", () => {
  const settings = withColour("text.mutedColour", "#777777");

  expect(themeResult(settings).outcome).toBe("fixed");
  expect(colourNotes(settings)["text.mutedColour"]).toEqual({
    under: false,
    text: "#777777 makes text a little hard to read, so the preview and the CSS use #696969, a little darker.",
  });
});

test("a colour that cannot be read gets a darker one that can", () => {
  const settings = withColour("text.mutedColour", "#aaaaaa");
  const note = colourNotes(settings)["text.mutedColour"];

  expect(themeResult(settings).outcome).toBe("refused");
  expect(note?.under).toBe(true);
  expect(note?.text).toMatch(
    /^Text is hard to read with this colour\. Try #[0-9a-f]{6}, the nearest darker colour that reads\.$/,
  );
  expect(note?.suggestion).toMatch(/^#[0-9a-f]{6}$/);

  const fixed = withColour("text.mutedColour", note?.suggestion ?? "");

  expect(themeResult(fixed).accepted).toBe(true);
});

test("a changed colour that makes other text unreadable gets one that fixes it", () => {
  const settings = withColour("background.panel", "#555555");
  const notes = colourNotes(settings);
  const note = notes["background.panel"];

  expect(notes["text.colour"]?.text).toBe(
    "Text is hard to read with this colour and one you changed. The row of the colour you changed says what to try.",
  );
  expect(note?.text).toMatch(
    /^With this colour, text in the colours marked here is hard to read\. Try #[0-9a-f]{6}, the nearest lighter colour that fixes it\.$/,
  );
  expect(
    themeResult(withColour("background.panel", note?.suggestion ?? ""))
      .accepted,
  ).toBe(true);
});

test("no note says a contrast ratio", () => {
  for (const [field, value] of [
    ["text.mutedColour", "#777777"],
    ["text.mutedColour", "#aaaaaa"],
    ["background.panel", "#555555"],
  ] as const) {
    for (const note of Object.values(colourNotes(withColour(field, value)))) {
      expect(note?.text).not.toMatch(/:1/);
    }
  }
});
