import { descriptionOf, pageMetadata } from "@/shared/site-map";
import { TeachAgentButton } from "@/features/teach-agent";
import { DocumentationPager } from "@/widgets/documentation-page";
import { introduction, steps } from "../model/steps";
import { FamilyIndex } from "./family-index";
import { LimitsList } from "./limits-list";
import { Step } from "./step";

export const gettingStartedMetadata = pageMetadata({
  title: "Getting started · bottega-ui",
  description: descriptionOf("/docs"),
  path: "/docs",
});

export function GettingStartedScreen() {
  return (
    <div className="grid max-w-6xl gap-16">
      <header className="grid max-w-[46rem] gap-6">
        <h1 className="text-[clamp(3rem,7vw,5.5rem)] leading-[0.9] font-extrabold tracking-[-0.04em]">
          Getting started
        </h1>
        <p className="text-xl leading-relaxed font-medium text-timetable-grey">
          {introduction}
        </p>
        <div className="grid gap-2">
          <p className="text-base font-medium text-timetable-grey">
            For a coding agent, one click copies this page and the docs index
            for it.
          </p>
          <TeachAgentButton />
        </div>
      </header>

      <LimitsList />

      {steps.map((step) => (
        <Step key={step.id} step={step} />
      ))}

      <FamilyIndex />

      <DocumentationPager href="/docs" />
    </div>
  );
}
