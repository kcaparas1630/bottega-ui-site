import { contrastVerdict, parseHex } from "../colour";

test("reads a typed colour as lowercase #rrggbb, adding a missing #", () => {
  expect(parseHex("#F2B90C")).toBe("#f2b90c");
  expect(parseHex(" 2563eb ")).toBe("#2563eb");
});

test("refuses what is not six hex digits", () => {
  expect(parseHex("#f2b90")).toBeNull();
  expect(parseHex("#f2b90cc")).toBeNull();
  expect(parseHex("#g2b90c")).toBeNull();
  expect(parseHex("")).toBeNull();
});

test("writes contrast rounded down and says whether text passes", () => {
  expect(contrastVerdict("#000000", "#ffffff")).toEqual({
    ratio: "21.0:1",
    passes: true,
    minimum: "4.5:1",
  });
  expect(contrastVerdict("#777777", "#ffffff")).toEqual({
    ratio: "4.4:1",
    passes: false,
    minimum: "4.5:1",
  });
});
