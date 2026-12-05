import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { wcagCriterionNames } from "./wcag-criteria";

export type Criterion = { id: string; name: string };

export type KeyboardCoverage = {
  criterion: Criterion;
  tests: readonly string[];
};

export type AccessibilityRecords = {
  scanned: readonly Criterion[];
  keyboard: readonly KeyboardCoverage[];
};

const recordsFolder = join(
  process.cwd(),
  "node_modules",
  "bottega-ui",
  "dist",
  "accessibility",
);

function isStringList(value: unknown): value is string[] {
  return (
    Array.isArray(value) && value.every((item) => typeof item === "string")
  );
}

function readRecord(file: string, key: string, name: string): unknown {
  const path = join(recordsFolder, file);

  if (!existsSync(path)) {
    throw new Error(
      `The installed bottega-ui has no accessibility records for ${name}.`,
    );
  }

  const record: unknown = JSON.parse(readFileSync(path, "utf8"));

  return typeof record === "object" && record !== null && key in record
    ? Object.entries(record).find(([field]) => field === key)?.[1]
    : undefined;
}

function criterionOf(id: string): Criterion {
  const name = wcagCriterionNames.get(id);

  if (!name) {
    throw new Error(
      `The accessibility records name ${id}, which the site cannot name.`,
    );
  }

  return { id, name };
}

export function readAccessibilityRecords(name: string): AccessibilityRecords {
  const scanned = readRecord(`${name}.json`, "scannedCriteria", name);
  const keyboard = readRecord(
    `${name}.keyboard.json`,
    "keyboardCriteria",
    name,
  );

  return {
    scanned: isStringList(scanned) ? scanned.map((id) => criterionOf(id)) : [],
    keyboard:
      typeof keyboard === "object" && keyboard !== null
        ? Object.entries(keyboard).map(([id, tests]) => ({
            criterion: criterionOf(id),
            tests: isStringList(tests) ? tests : [],
          }))
        : [],
  };
}
