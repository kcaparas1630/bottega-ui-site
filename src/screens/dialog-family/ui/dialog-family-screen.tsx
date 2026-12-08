import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { dialogFamily } from "./content";

export const dialogFamilyMetadata = familyMetadata("dialog");

export function DialogFamilyScreen() {
  return <FamilyScreen content={dialogFamily} />;
}
