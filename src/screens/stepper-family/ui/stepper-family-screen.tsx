import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { stepperFamily } from "./content";

export const stepperFamilyMetadata = familyMetadata("stepper");

export function StepperFamilyScreen() {
  return <FamilyScreen content={stepperFamily} />;
}
