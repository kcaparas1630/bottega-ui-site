import {
  accessibilityRows,
  asSentence,
  untestedCriteria,
} from "../accessibility-rows";

const keyboard = { id: "2.1.1", name: "Keyboard" };
const contrast = { id: "1.4.3", name: "Contrast (Minimum)" };
const roles = { id: "4.1.2", name: "Name, Role, Value" };

test("lists each criterion once, in WCAG order, with what checks it", () => {
  expect(
    accessibilityRows({
      scanned: [roles, contrast],
      keyboard: [
        { criterion: keyboard, tests: ["Space switches it"] },
        { criterion: roles, tests: ["Tab names it"] },
      ],
    }),
  ).toEqual([
    { criterion: contrast, scanned: true, keyboardTests: [] },
    {
      criterion: keyboard,
      scanned: false,
      keyboardTests: ["Space switches it"],
    },
    { criterion: roles, scanned: true, keyboardTests: ["Tab names it"] },
  ]);
});

test("lists what neither the tests nor a hand check covers, in WCAG order", () => {
  const untested = untestedCriteria(
    [{ criterion: keyboard, scanned: false, keyboardTests: ["a"] }],
    ["1.4.3"],
  );

  expect(untested.map((criterion) => criterion.id)).not.toContain("2.1.1");
  expect(untested.map((criterion) => criterion.id)).not.toContain("1.4.3");
  expect(untested[0]).toEqual({ id: "1.1.1", name: "Non-text Content" });
  expect(untested).toHaveLength(53);
});

test("shows a test's name as a sentence", () => {
  expect(asSentence("arrow keys wrap round")).toBe("Arrow keys wrap round");
});
