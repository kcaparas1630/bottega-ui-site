export type Heading = { id: string; label: string; level: 2 | 3 };

function componentsUnderTheSameSection(
  headings: readonly Heading[],
  index: number,
) {
  let first = index;
  let last = index;

  while (headings[first - 1]?.level === 3) first--;
  while (headings[last + 1]?.level === 3) last++;

  return last - first + 1;
}

export function outlineOf(headings: readonly Heading[]) {
  return headings.filter(
    (heading, index) =>
      heading.level === 2 || componentsUnderTheSameSection(headings, index) > 1,
  );
}

export function headingBeingRead(
  headings: readonly { id: string; top: number }[],
  { readingLine, atBottom }: { readingLine: number; atBottom: boolean },
) {
  if (atBottom) return headings.at(-1)?.id;

  const passed = headings.filter((heading) => heading.top <= readingLine);

  return (passed.at(-1) ?? headings.at(0))?.id;
}
