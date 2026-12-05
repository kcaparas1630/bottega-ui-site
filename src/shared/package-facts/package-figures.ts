import { componentCount, familyCount } from "@/shared/site-map";
import { refuseFactsRecordedForAnotherVersion } from "./installed-version";

const recorded = {
  version: "0.1.1",
  browserTests: 157,
  hostTests: 11,
  screenshotStates: 111,
  accessibilityViolations: 0,
} as const;

export function readPackageFigures() {
  refuseFactsRecordedForAnotherVersion(recorded.version, "The package figures");

  return {
    version: recorded.version,
    tests: recorded.browserTests + recorded.hostTests,
    browserTests: recorded.browserTests,
    screenshotStates: recorded.screenshotStates,
    accessibilityViolations: recorded.accessibilityViolations,
    components: componentCount,
    families: familyCount,
  };
}
