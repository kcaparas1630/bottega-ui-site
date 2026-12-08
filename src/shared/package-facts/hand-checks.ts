import type { FamilySlug } from "@/shared/site-map";

export type HandCheck = {
  criterion: string;
  date: string;
  version: string;
  outcome: string;
};

export type ScreenReaderCheck = {
  screenReader: string;
  browser: string;
  date: string;
  version: string;
  outcome: string;
};

type RecordedChecks = {
  criteria: readonly HandCheck[];
  screenReaders: readonly ScreenReaderCheck[];
};

const recorded: Partial<Record<FamilySlug, RecordedChecks>> = {};

const builtWithoutBaseUi: ReadonlySet<FamilySlug> = new Set([
  "stepper",
  "carousel",
  "list",
  "table",
  "code-block",
]);

export function handChecksOf(slug: FamilySlug) {
  const checks = recorded[slug];

  return {
    criteria: checks?.criteria ?? [],
    screenReaders: checks?.screenReaders ?? [],
    needsScreenReaderPass: builtWithoutBaseUi.has(slug),
  };
}
