import { readAccessibilityRecords } from "..";

test("reads which criteria a family's scan and keyboard tests cover, by name", () => {
  expect(readAccessibilityRecords("switch")).toEqual({
    scanned: [
      { id: "1.4.3", name: "Contrast (Minimum)" },
      { id: "4.1.2", name: "Name, Role, Value" },
    ],
    keyboard: [
      {
        criterion: { id: "2.1.1", name: "Keyboard" },
        tests: [
          "a switch is named by its label, and Space or Enter switches it at once",
        ],
      },
    ],
  });
});

test("stops the build when the installed package has no records for a family", () => {
  expect(() => readAccessibilityRecords("nonesuch")).toThrow(
    "The installed bottega-ui has no accessibility records for nonesuch.",
  );
});
