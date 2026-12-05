import { isUkPostcode } from "../is-uk-postcode";

test("accepts full postcodes with or without the space", () => {
  expect(isUkPostcode("BS1 4ND")).toBe(true);
  expect(isUkPostcode("bs14nd")).toBe(true);
  expect(isUkPostcode("SW1A 1AA")).toBe(true);
  expect(isUkPostcode("M1 1AE")).toBe(true);
  expect(isUkPostcode("B33 8TH")).toBe(true);
});

test("ignores spaces around it", () => {
  expect(isUkPostcode("  LS1 4AP ")).toBe(true);
});

test("refuses half a postcode", () => {
  expect(isUkPostcode("BS1")).toBe(false);
  expect(isUkPostcode("BS1 4N")).toBe(false);
});

test("refuses what is not a postcode", () => {
  expect(isUkPostcode("")).toBe(false);
  expect(isUkPostcode("12345")).toBe(false);
  expect(isUkPostcode("BSX 4ND")).toBe(false);
  expect(isUkPostcode("ABC1 4ND")).toBe(false);
  expect(isUkPostcode("BS1 - 4ND")).toBe(false);
});
