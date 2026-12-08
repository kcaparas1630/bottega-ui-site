import { mixHex, parseHex } from "../colour";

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

test("mixes a colour part of the way toward another", () => {
  expect(mixHex("#aaaaaa", "#000000", 0)).toBe("#aaaaaa");
  expect(mixHex("#aaaaaa", "#000000", 0.5)).toBe("#555555");
  expect(mixHex("#555555", "#ffffff", 1)).toBe("#ffffff");
});
