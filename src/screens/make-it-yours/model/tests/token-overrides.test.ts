import { houseSettings } from "../settings";
import {
  changedTokens,
  contrastChecks,
  overrideCss,
  previewProperties,
} from "../token-overrides";

test("the house settings change nothing", () => {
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

test("a new forward colour brings its hover shade with it", () => {
  const settings = {
    ...houseSettings,
    colours: { ...houseSettings.colours, "--color-line-yellow": "#2563EB" },
  };

  expect(changedTokens(settings)).toEqual([
    ["--color-line-yellow", "#2563eb"],
    ["--color-yellow-deep", "#2057ce"],
  ]);
});

test("writes only the changed tokens into :root", () => {
  const settings = {
    ...houseSettings,
    corner: "8px",
    typeface: "serif",
  } as const;

  expect(overrideCss(settings)).toBe(
    [
      '@import "tailwindcss";',
      '@import "bottega-ui/styles.css";',
      "",
      ":root {",
      '  --font-house: Georgia, "Times New Roman", serif;',
      "  --radius-control: 8px;",
      "}",
    ].join("\n"),
  );
});

test("turning motion off zeroes every duration", () => {
  const changed = Object.fromEntries(
    changedTokens({ ...houseSettings, motion: "off" }),
  );

  expect(changed["--motion-travel"]).toBe("0ms");
  expect(changed["--motion-arrive-from"]).toBe("1");
});

test("the preview restates the tokens the stylesheet derives", () => {
  expect(previewProperties(houseSettings)["--motion-arrive-delay"]).toBe(
    "calc(var(--motion-travel) * 0.78)",
  );
});

test("the house colours all pass, and pale ink fails on every surface", () => {
  const house = contrastChecks(houseSettings.colours);

  expect(house.labelOnForward.passes).toBe(true);
  expect(house.inkOnSurface.passes).toBe(true);
  expect(house.inkOnGround.passes).toBe(true);

  const pale = contrastChecks({
    ...houseSettings.colours,
    "--color-sign-ink": "#dddddd",
  });

  expect(pale.inkOnSurface).toEqual({ ratio: "1.3:1", passes: false });
  expect(pale.inkOnGround.passes).toBe(false);
});
