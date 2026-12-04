const hints = [
  { keys: "↑ ↓", does: "to move" },
  { keys: "Enter", does: "to open" },
  { keys: "Esc", does: "to close" },
];

export function KeyHints() {
  return (
    <p className="flex gap-4 border-t-2 border-disabled-fill px-5 py-2.5 text-sm font-bold text-timetable-grey">
      {hints.map((hint) => (
        <span key={hint.keys}>
          <kbd className="font-sans text-sign-ink">{hint.keys}</kbd> {hint.does}
        </span>
      ))}
    </p>
  );
}
