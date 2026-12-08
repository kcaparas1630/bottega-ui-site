import { findPages } from "..";

const labels = (query: string) => findPages(query).map((page) => page.label);

test("finds a family by the start of its name", () => {
  expect(labels("sel")).toEqual(["Select"]);
});

test("finds a page by the start of any word in its name", () => {
  expect(labels("yours")).toEqual(["Make it yours"]);
});

test("finds a family by a component it documents", () => {
  expect(labels("checkboxgroup")).toEqual(["Checkbox"]);
});

test("finds a family by the part of a joined component name", () => {
  expect(labels("row")).toEqual(["List", "Table"]);
});

test("lists every page, outside links included, before anything is typed", () => {
  expect(labels("")).toEqual([
    "Home",
    "About",
    "Docs",
    "Compositions",
    "Make it yours",
    "Changelog",
    "Getting started",
    "Button",
    "Field",
    "Textarea",
    "Select",
    "Combobox",
    "Checkbox",
    "Radio group",
    "Switch",
    "Stepper",
    "List",
    "Carousel",
    "Dialog",
    "Sheet",
    "Popover",
    "Tooltip",
    "Menu",
    "Toast",
    "Tabs",
    "Breadcrumbs",
    "Pager",
    "Accordion",
    "Table",
    "Code block",
    "GitHub",
    "npm",
  ]);
});

test("puts pages named for the words before pages that only document them", () => {
  expect(labels("text")).toEqual(["Textarea", "Field"]);
});

test("describes a family that documents several components by naming them", () => {
  const field = findPages("field").find((page) => page.label === "Field");

  expect(field?.detail).toBe("Field and TextInput");
});

test("leaves a page that documents one component undescribed", () => {
  const button = findPages("button").find((page) => page.label === "Button");

  expect(button).toBeDefined();
  expect(button?.detail).toBeUndefined();
});
