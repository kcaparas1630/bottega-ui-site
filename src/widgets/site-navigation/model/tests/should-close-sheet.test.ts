import { shouldCloseSheet } from "../should-close-sheet";

test("closes the sheet when it is dragged down far enough", () => {
  expect(shouldCloseSheet({ distance: 130, milliseconds: 800 })).toBe(true);
});

test("closes the sheet on a quick flick, however short", () => {
  expect(shouldCloseSheet({ distance: 60, milliseconds: 80 })).toBe(true);
});

test("springs the sheet back after a short, slow drag", () => {
  expect(shouldCloseSheet({ distance: 60, milliseconds: 400 })).toBe(false);
});

test("treats a drag of a few pixels as a tap that closes it", () => {
  expect(shouldCloseSheet({ distance: 3, milliseconds: 200 })).toBe(true);
});
