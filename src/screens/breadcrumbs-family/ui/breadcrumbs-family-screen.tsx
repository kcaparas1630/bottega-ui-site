import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { breadcrumbsFamily } from "./content";

export const breadcrumbsFamilyMetadata = familyMetadata("breadcrumbs");

export function BreadcrumbsFamilyScreen() {
  return <FamilyScreen content={breadcrumbsFamily} />;
}
