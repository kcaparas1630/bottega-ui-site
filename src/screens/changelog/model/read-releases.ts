import { refuseFactsRecordedForAnotherVersion } from "@/shared/package-facts";
import { releases } from "./releases";

export function readReleases() {
  refuseFactsRecordedForAnotherVersion(
    releases[0]?.version ?? "none",
    "The newest release note",
  );

  return releases;
}
