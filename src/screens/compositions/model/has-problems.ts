export function hasProblems(problems: Record<string, string | undefined>) {
  return Object.values(problems).some(Boolean);
}
