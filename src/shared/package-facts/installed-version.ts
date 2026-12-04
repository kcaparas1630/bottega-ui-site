import { readFileSync } from "node:fs";
import { join } from "node:path";

function hasVersion(manifest: unknown): manifest is { version: string } {
  return (
    typeof manifest === "object" &&
    manifest !== null &&
    "version" in manifest &&
    typeof manifest.version === "string"
  );
}

export function installedVersion() {
  const manifestPath = join(
    process.cwd(),
    "node_modules",
    "bottega-ui",
    "package.json",
  );
  const manifest: unknown = JSON.parse(readFileSync(manifestPath, "utf8"));

  if (!hasVersion(manifest)) {
    throw new Error("The installed bottega-ui has no version.");
  }

  return manifest.version;
}

export function refuseFactsRecordedForAnotherVersion(
  recordedVersion: string,
  facts: string,
) {
  const installed = installedVersion();

  if (recordedVersion !== installed) {
    throw new Error(
      `${facts} was recorded for bottega-ui ${recordedVersion}, but ${installed} is installed.`,
    );
  }
}
