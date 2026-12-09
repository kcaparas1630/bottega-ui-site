export function Stamp({
  word,
  line,
  label,
  className = "",
}: {
  word: string;
  line: string;
  label: string;
  className?: string;
}) {
  return (
    <svg
      className={`stamp ${className}`}
      viewBox="0 0 140 140"
      role="img"
      aria-label={label}
    >
      <circle cx="70" cy="70" r="66" />
      <circle cx="70" cy="70" r="56" />
      <text x="70" y="70" textAnchor="middle" className="stamp-word">
        {word}
      </text>
      <text x="70" y="94" textAnchor="middle" className="stamp-line">
        {line}
      </text>
    </svg>
  );
}
