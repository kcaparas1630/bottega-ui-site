import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { buttonFamily } from "./content";

export const buttonFamilyMetadata = familyMetadata("button");

export function ButtonFamilyScreen() {
  return <FamilyScreen content={buttonFamily} />;
}
