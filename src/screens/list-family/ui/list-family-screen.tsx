import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { list } from "./content";

export const listFamilyMetadata = familyMetadata("list");

export function ListFamilyScreen() {
  return <FamilyScreen content={list} />;
}
