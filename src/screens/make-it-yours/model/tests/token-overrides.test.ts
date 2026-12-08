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
  expect(colourNotes(result)).toEqual({});
});

test("says on its row how the package moved a colour a little short", () => {
  const result = themeResult(withColour("text.mutedColour", "#777777"));

  expect(result.outcome).toBe("fixed");
  expect(colourNotes(result)["text.mutedColour"]).toEqual({
    under: false,
    text: "The package moves it from #777777 to #696969, to reach the 4.5:1 words need.",
  });
});

test("gives each refusal to the row of the colour it names", () => {
  const result = themeResult(withColour("text.mutedColour", "#aaaaaa"));

  expect(result.outcome).toBe("refused");
  expect(colourNotes(result)["text.mutedColour"]).toEqual({
    under: true,
    text: [
      "text.mutedColour #aaaaaa reads at 1.95:1 on background.page #ecece6, and words need 4.5:1.",
      "text.mutedColour #aaaaaa reads at 2.32:1 on background.panel #ffffff, and words need 4.5:1.",
    ].join(" "),
  });
});
