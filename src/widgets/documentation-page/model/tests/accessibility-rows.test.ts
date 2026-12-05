import { accessibilityRows } from "../accessibility-rows";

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
