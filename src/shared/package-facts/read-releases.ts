import { refuseFactsRecordedForAnotherVersion } from "./installed-version";
import { releases } from "./releases";

export function readReleases() {
  refuseFactsRecordedForAnotherVersion(
    releases[0]?.version ?? "none",
    "The newest release note",
  );

  return releases;
}
