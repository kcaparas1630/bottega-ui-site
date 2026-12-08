import { houseSettings, type Settings } from "../settings";
import {
  changedTokens,
  contrastChecks,
  overrideCss,
  previewProperties,
  themeOf,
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
  expect(overrideCss(houseSettings)).toBe(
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

  expect(overrideCss(settings)).toBe(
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

test("the preview takes the same variables as the copied CSS", () => {
  const settings = withColour("border.colour", "#2563eb");

  expect(previewProperties(settings)).toEqual(
    Object.fromEntries(changedTokens(settings)),
  );
});

test("the house colours all pass, and pale text fails on every background", () => {
  const house = contrastChecks(houseSettings);

  expect(house.labelOnPrimary.passes).toBe(true);
  expect(house.labelOnError.passes).toBe(true);
  for (const check of [
    house.text,
    house.mutedText,
    house.border,
    house.error,
  ]) {
    expect(check.panel.passes && check.page.passes).toBe(true);
  }

  const pale = contrastChecks(withColour("text.colour", "#dddddd"));

  expect(pale.text.panel).toEqual({
    ratio: "1.3:1",
    passes: false,
    minimum: "4.5:1",
  });
  expect(pale.text.page.passes).toBe(false);
});

test("checks the label the package puts on the primary fill", () => {
  const checks = contrastChecks(withColour("colours.primary", "#777777"));

  expect(checks.labelOnPrimary.passes).toBe(false);
});

test("checks muted text on both backgrounds", () => {
  const checks = contrastChecks(withColour("text.mutedColour", "#8a8a84"));

  expect(checks.mutedText.panel.passes).toBe(false);
  expect(checks.mutedText.page.passes).toBe(false);
});

test("holds a border to the 3:1 a graphic needs, not the 4.5:1 of text", () => {
  const checks = contrastChecks(withColour("border.colour", "#8c8c8c"));

  expect(checks.border.panel).toMatchObject({ passes: true, minimum: "3:1" });
  expect(checks.border.page.passes).toBe(false);
});

test("checks the error colour as text on both backgrounds", () => {
  const checks = contrastChecks(withColour("colours.error", "#ff6b6b"));

  expect(checks.error.panel.passes).toBe(false);
});
