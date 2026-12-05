import { isEmail } from "..";

test("accepts a whole address", () => {
  expect(isEmail("maria@example.com")).toBe(true);
});

test("ignores spaces around the address", () => {
  expect(isEmail("  maria@example.com ")).toBe(true);
});

test("refuses an address with nothing after the at sign", () => {
  expect(isEmail("maria@")).toBe(false);
});

test("refuses a domain without a dot", () => {
  expect(isEmail("maria@example")).toBe(false);
});

test("refuses a domain that ends in a dot", () => {
  expect(isEmail("maria@example.")).toBe(false);
});

test("refuses two at signs", () => {
  expect(isEmail("maria@home@example.com")).toBe(false);
});

test("refuses a space inside the address", () => {
  expect(isEmail("maria lopez@example.com")).toBe(false);
});
