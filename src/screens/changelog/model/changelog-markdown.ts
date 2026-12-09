import { groupNotesByFamily } from "./group-notes";
import type { Note, Release } from "@/shared/package-facts";

function noteMarkdown(note: Note) {
  const paragraphs = [note.summary, ...note.details];
  const last = paragraphs.length - 1;
  const withCommit = paragraphs.map((paragraph, index) =>
    index === last ? `${paragraph} (${note.commit})` : paragraph,
  );

  return `- ${withCommit.join("\n\n  ")}`;
}

function releaseMarkdown(release: Release) {
  return [
    `## ${release.version}`,
    ...release.parts.flatMap((part) => [
      `### ${part.heading}`,
      ...groupNotesByFamily(part.notes).flatMap((group) => [
        `#### ${group.name}`,
        ...group.notes.map(noteMarkdown),
      ]),
    ]),
  ];
}

export function changelogMarkdown(releases: readonly Release[]) {
  const blocks = [
    "# Changelog",
    "Every release of bottega-ui, newest first, copied unchanged from the package's CHANGELOG.md.",
    ...releases.flatMap(releaseMarkdown),
  ];

  return `${blocks.join("\n\n")}\n`;
}
