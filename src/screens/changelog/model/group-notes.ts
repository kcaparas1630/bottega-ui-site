import { families } from "@/shared/site-map";
import { everythingElse, type Note, type NoteFamily } from "./releases";

const groupOrder: readonly { family: NoteFamily; name: string }[] = [
  ...families.map((family) => ({ family: family.slug, name: family.name })),
  { family: everythingElse, name: "Everything else" },
];

export function groupNotesByFamily(notes: readonly Note[]) {
  return groupOrder
    .map(({ family, name }) => ({
      name,
      notes: notes.filter((note) => note.family === family),
    }))
    .filter((group) => group.notes.length > 0);
}
