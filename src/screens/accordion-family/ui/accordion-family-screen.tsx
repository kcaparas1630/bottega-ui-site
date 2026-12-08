import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { accordionFamily } from "./content";

export const accordionFamilyMetadata = familyMetadata("accordion");

export function AccordionFamilyScreen() {
  return <FamilyScreen content={accordionFamily} />;
}
