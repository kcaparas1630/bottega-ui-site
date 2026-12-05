import { stateId } from "../state-id";

test("joins the words of a state's name with hyphens", () => {
  expect(stateId("Loading after a press")).toBe("state-loading-after-a-press");
});

test("drops punctuation and the hyphens it would leave at either end", () => {
  expect(stateId("Failed, then corrected")).toBe("state-failed-then-corrected");
  expect(stateId("(Mixed) ")).toBe("state-mixed");
});

test("keeps digits", () => {
  expect(stateId("Step 2 of 4")).toBe("state-step-2-of-4");
});
