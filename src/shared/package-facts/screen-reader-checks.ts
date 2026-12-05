export type ScreenReaderCheck = {
  screenReader: string;
  browser: string;
  date: string;
  version: string;
  outcome: string;
};

const checksByFamily: Readonly<Record<string, readonly ScreenReaderCheck[]>> =
  {};

export function screenReaderChecksOf(name: string) {
  return checksByFamily[name] ?? [];
}
