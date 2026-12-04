import { isPostcode } from "../is-postcode";

test("accepts five digits", () => {
  expect(isPostcode("28004")).toBe(true);
});

test("refuses a letter O in place of a zero", () => {
  expect(isPostcode("28O04")).toBe(false);
});

test("refuses four or six digits", () => {
  expect(isPostcode("2800")).toBe(false);
  expect(isPostcode("280040")).toBe(false);
});
