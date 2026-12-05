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

function isScanRecord(
  record: unknown,
): record is { scannedCriteria: string[] } {
  return (
    typeof record === "object" &&
    record !== null &&
    "scannedCriteria" in record &&
    isStringList(record.scannedCriteria)
  );
}

function isKeyboardRecord(
  record: unknown,
): record is { keyboardCriteria: Record<string, string[]> } {
  return (
    typeof record === "object" &&
    record !== null &&
    "keyboardCriteria" in record &&
    typeof record.keyboardCriteria === "object" &&
    record.keyboardCriteria !== null &&
    Object.values(record.keyboardCriteria).every((tests) => isStringList(tests))
  );
}

function readRecord(file: string, name: string): unknown {
  const path = join(recordsFolder, file);

  if (!existsSync(path)) {
    throw new Error(
      `The installed bottega-ui has no accessibility records for ${name}.`,
    );
  }

  return JSON.parse(readFileSync(path, "utf8"));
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
  const scan = readRecord(`${name}.json`, name);
  const keyboard = readRecord(`${name}.keyboard.json`, name);

  if (!isScanRecord(scan) || !isKeyboardRecord(keyboard)) {
    throw new Error(
      `The accessibility records for ${name} are not in the shape the site reads.`,
    );
  }

  return {
    scanned: scan.scannedCriteria.map((id) => criterionOf(id)),
    keyboard: Object.entries(keyboard.keyboardCriteria).map(([id, tests]) => ({
      criterion: criterionOf(id),
      tests,
    })),
  };
}
