import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { textarea } from "./content";

export const textareaFamilyMetadata = familyMetadata("textarea");

export function TextareaFamilyScreen() {
  return <FamilyScreen content={textarea} />;
}
