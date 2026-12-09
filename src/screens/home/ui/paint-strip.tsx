export function PaintStrip({ paint }: { paint: readonly string[] }) {
  return (
    <span className="paint-strip">
      {paint.map((colour, index) => (
        <i key={`${String(index)}${colour}`} style={{ background: colour }} />
      ))}
      <span className="sr-only">{paint.join(", ")}</span>
    </span>
  );
}
