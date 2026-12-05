import { readPackageFigures, refuseFactsRecordedForAnotherVersion } from "..";

test("reports the figures recorded for the installed version", () => {
  expect(readPackageFigures()).toEqual({
    version: "0.1.0",
    tests: 166,
    browserTests: 157,
    screenshotStates: 111,
    accessibilityViolations: 0,
    components: 15,
    families: 10,
  });
});

test("stops the build when facts were recorded for another version", () => {
  expect(() => {
    refuseFactsRecordedForAnotherVersion("0.0.9", "The changelog");
  }).toThrow(
    "The changelog was recorded for bottega-ui 0.0.9, but 0.1.0 is installed.",
  );
});

test("lets facts recorded for the installed version through", () => {
  expect(() => {
    refuseFactsRecordedForAnotherVersion("0.1.0", "The changelog");
  }).not.toThrow();
});
