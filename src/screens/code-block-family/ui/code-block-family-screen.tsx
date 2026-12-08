import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { codeBlockFamily } from "./content";

export const codeBlockFamilyMetadata = familyMetadata("code-block");

export function CodeBlockFamilyScreen() {
  return <FamilyScreen content={codeBlockFamily} />;
}
