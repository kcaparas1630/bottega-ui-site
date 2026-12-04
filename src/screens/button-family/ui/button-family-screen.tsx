import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { button } from "./content";

export const buttonFamilyMetadata = familyMetadata("button");

export function ButtonFamilyScreen() {
  return <FamilyScreen content={button} />;
}
