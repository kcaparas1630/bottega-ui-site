import { componentCount, familyCount } from "@/shared/site-map";
import { refuseFactsRecordedForAnotherVersion } from "./installed-version";

const recorded = {
  version: "0.4.0",
  browserTests: 372,
  hostTests: 245,
  screenshotStates: 230,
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
