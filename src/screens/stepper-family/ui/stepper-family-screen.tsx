import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { stepper } from "./content";

export const stepperFamilyMetadata = familyMetadata("stepper");

export function StepperFamilyScreen() {
  return <FamilyScreen content={stepper} />;
}
