import type { AccessibilityRecords, Criterion } from "@/shared/package-facts";

export type AccessibilityRow = {
  criterion: Criterion;
  scanned: boolean;
  keyboardTests: readonly string[];
};

function inWcagOrder(first: AccessibilityRow, second: AccessibilityRow) {
  return first.criterion.id.localeCompare(second.criterion.id, "en", {
    numeric: true,
  });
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

  return [...rows.values()].sort(inWcagOrder);
}

export function checkedBy(row: AccessibilityRow) {
  return [
    ...(row.scanned ? ["Accessibility scan of every state"] : []),
    ...row.keyboardTests.map((test) => `Keyboard test: ${test}`),
  ];
}
