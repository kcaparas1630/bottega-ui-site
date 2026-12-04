import { isCurrentPage, isCurrentSection } from "..";

test("marks Home only on the home page", () => {
  expect(isCurrentPage("/", "/")).toBe(true);
  expect(isCurrentPage("/", "/about")).toBe(false);
});

test("marks a site page on its own address and the pages under it", () => {
  expect(isCurrentPage("/compositions", "/compositions")).toBe(true);
  expect(isCurrentPage("/changelog", "/changelog/0.1.0")).toBe(true);
});

test("leaves Docs unmarked on a family page, where the family is marked", () => {
  expect(isCurrentPage("/docs", "/docs")).toBe(true);
  expect(isCurrentPage("/docs", "/docs/button")).toBe(false);
  expect(isCurrentPage("/docs/button", "/docs/button")).toBe(true);
});

test("never marks an outside link", () => {
  expect(isCurrentPage("https://github.com/kcaparas1630/bottega-ui", "/")).toBe(
    false,
  );
});

test("marks Docs as the section being read on a family page", () => {
  expect(isCurrentSection("/docs", "/docs/button")).toBe(true);
  expect(isCurrentSection("/docs", "/docs")).toBe(true);
  expect(isCurrentSection("/docs", "/compositions")).toBe(false);
});
