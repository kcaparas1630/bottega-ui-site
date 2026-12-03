import { readFileSync } from "node:fs";
import { join } from "node:path";

/** The version of bottega-ui this site is built against. Server and build only. */
export function installedVersion() {
  const manifest: unknown = JSON.parse(
    readFileSync(
      join(process.cwd(), "node_modules", "bottega-ui", "package.json"),
      "utf8",
    ),
  );
  if (
    typeof manifest === "object" &&
    manifest !== null &&
    "version" in manifest &&
    typeof manifest.version === "string"
  ) {
    return manifest.version;
  }

  throw new Error("The installed bottega-ui has no version.");
}

/**
 * Stops the build when facts copied from the package were recorded for other
 * versions than the one installed, so the site never shows stale ones.
 * `what` names the facts and `fix` says how to bring them up to date.
 */
export function checkRecorded(
  installed: string,
  recordedFor: readonly string[],
  what: string,
  fix: string,
) {
  if (!recordedFor.includes(installed)) {
    throw new Error(
      `${what} were recorded for bottega-ui ${recordedFor.join(", ")}, but ${installed} is installed. ${fix}`,
    );
  }
}
