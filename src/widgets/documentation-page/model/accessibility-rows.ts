import {
  type AccessibilityRecords,
  type Criterion,
  wcagCriterionNames,
} from "@/shared/package-facts";

export type AccessibilityRow = {
  criterion: Criterion;
  scanned: boolean;
  keyboardTests: readonly string[];
};

export const accessibilityLabels = {
  automatic: "Tested automatically",
  byHand: "Checked by hand",
  screenReaders: "Screen readers",
  untested: "Not yet tested",
  scan: "Accessibility scan of every state",
  keyboardTests: "Keyboard tests",
  none: "Not yet tested.",
  needsScreenReaderPass:
    "This family is built without Base UI, so it needs a screen-reader pass.",
  handColumns: ["Criterion", "Date", "Version", "Outcome"],
  screenReaderColumns: [
    "Screen reader",
    "Browser",
    "Date",
    "Version",
    "Outcome",
  ],
} as const;

function byWcagOrder(first: Criterion, second: Criterion) {
  return first.id.localeCompare(second.id, "en", { numeric: true });
}

export function accessibilityRows(records: AccessibilityRecords) {
  const rows = new Map<string, AccessibilityRow>();

  for (const criterion of records.scanned) {
    rows.set(criterion.id, { criterion, scanned: true, keyboardTests: [] });
  }

  for (const { criterion, tests } of records.keyboard) {
    const row = rows.get(criterion.id);

    rows.set(criterion.id, {
      criterion,
      scanned: row?.scanned ?? false,
      keyboardTests: tests,
    });
  }

  return [...rows.values()].sort((first, second) =>
    byWcagOrder(first.criterion, second.criterion),
  );
}

export function untestedCriteria(
  rows: readonly AccessibilityRow[],
  checkedByHand: readonly string[],
) {
  const covered = new Set([
    ...rows.map((row) => row.criterion.id),
    ...checkedByHand,
  ]);

  return [...wcagCriterionNames]
    .filter(([id]) => !covered.has(id))
    .map(([id, name]) => ({ id, name }))
    .sort(byWcagOrder);
}

export function asSentence(testName: string) {
  return `${testName.charAt(0).toUpperCase()}${testName.slice(1)}`;
}

export function checkedBy(row: AccessibilityRow) {
  return [
    ...(row.scanned ? [accessibilityLabels.scan] : []),
    ...(row.keyboardTests.length > 0
      ? [
          `${accessibilityLabels.keyboardTests}: ${row.keyboardTests.map((test) => asSentence(test)).join("; ")}`,
        ]
      : []),
  ];
}
