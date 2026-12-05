import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { listFamily } from "./content";

export const listFamilyMetadata = familyMetadata("list");

export function ListFamilyScreen() {
  return <FamilyScreen content={listFamily} />;
}
