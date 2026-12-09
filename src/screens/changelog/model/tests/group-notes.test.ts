import { groupNotesByFamily } from "../group-notes";
import type { Note } from "@/shared/package-facts";

function note(commit: string, family: Note["family"]): Note {
  return { commit, family, summary: "", details: [] };
}

test("groups notes in the order the docs list the families, everything else last", () => {
  const groups = groupNotesByFamily([
    note("a", "everything-else"),
    note("b", "stepper"),
    note("c", "button"),
    note("d", "stepper"),
  ]);

  expect(groups.map((group) => group.name)).toEqual([
    "Button",
    "Stepper",
    "Everything else",
  ]);
  expect(groups[1]?.notes.map((grouped) => grouped.commit)).toEqual(["b", "d"]);
});

test("leaves out families with no notes", () => {
  expect(groupNotesByFamily([note("a", "field")])).toEqual([
    { name: "Field", notes: [note("a", "field")] },
  ]);
});
