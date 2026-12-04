import { headingBeingRead, outlineOf } from "../outline";

const section = (id: string) => ({ id, label: id, level: 2 as const });
const component = (id: string) => ({ id, label: id, level: 3 as const });

test("lists every section of the page", () => {
  const headings = [section("states"), section("usage"), section("props")];

  expect(outlineOf(headings).map((entry) => entry.id)).toEqual([
    "states",
    "usage",
    "props",
  ]);
});

test("lists the components a section covers when it covers several", () => {
  const headings = [
    section("states"),
    component("states-checkbox"),
    component("states-checkboxgroup"),
    section("usage"),
  ];

  expect(outlineOf(headings).map((entry) => entry.id)).toEqual([
    "states",
    "states-checkbox",
    "states-checkboxgroup",
    "usage",
  ]);
});

test("leaves out a lone component, whose section already names it", () => {
  const headings = [
    section("props"),
    component("props-button"),
    section("keyboard"),
  ];

  expect(outlineOf(headings).map((entry) => entry.id)).toEqual([
    "props",
    "keyboard",
  ]);
});

test("marks the last heading that has passed the reading line", () => {
  expect(
    headingBeingRead(
      [
        { id: "states", top: -900 },
        { id: "usage", top: 100 },
        { id: "props", top: 600 },
      ],
      { readingLine: 140, atBottom: false },
    ),
  ).toBe("usage");
});

test("marks the first heading before any has reached the reading line", () => {
  expect(
    headingBeingRead(
      [
        { id: "states", top: 400 },
        { id: "usage", top: 900 },
      ],
      { readingLine: 140, atBottom: false },
    ),
  ).toBe("states");
});

test("marks the last heading at the bottom of the page, however short its section", () => {
  expect(
    headingBeingRead(
      [
        { id: "props", top: -200 },
        { id: "keyboard", top: 500 },
      ],
      { readingLine: 140, atBottom: true },
    ),
  ).toBe("keyboard");
});
