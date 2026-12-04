export function NoteText({ text }: { text: string }) {
  return text.split("`").map((piece, index) =>
    index % 2 === 1 ? (
      <code key={index} className="font-mono text-[0.9em] text-sign-ink">
        {piece}
      </code>
    ) : (
      piece
    ),
  );
}
