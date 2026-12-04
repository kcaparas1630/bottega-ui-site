const tapAtMost = 6;
const dragAtLeast = 120;
const flickFasterThan = 0.6;

export function shouldCloseSheet({
  distance,
  milliseconds,
}: {
  distance: number;
  milliseconds: number;
}) {
  const speed = distance / Math.max(1, milliseconds);

  return (
    distance < tapAtMost || distance > dragAtLeast || speed > flickFasterThan
  );
}
