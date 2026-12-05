import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { textareaFamily } from "./content";

export const textareaFamilyMetadata = familyMetadata("textarea");

export function TextareaFamilyScreen() {
  return <FamilyScreen content={textareaFamily} />;
}
