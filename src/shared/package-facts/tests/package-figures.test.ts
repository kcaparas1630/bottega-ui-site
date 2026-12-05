import {
  installedVersion,
  readPackageFigures,
  refuseFactsRecordedForAnotherVersion,
} from "..";

test("reports the figures recorded for the installed version", () => {
  expect(readPackageFigures()).toEqual({
    version: "0.1.2",
    tests: 227,
    browserTests: 159,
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
    `The changelog was recorded for bottega-ui 0.0.9, but ${installedVersion()} is installed.`,
  );
});

test("lets facts recorded for the installed version through", () => {
  expect(() => {
    refuseFactsRecordedForAnotherVersion(installedVersion(), "The changelog");
  }).not.toThrow();
});
