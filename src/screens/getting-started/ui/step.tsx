import { CopyCommand } from "@/features/copy-command";
import { CodeBlock } from "@/shared/ui";
import type { Step as StepContent } from "../model/steps";

export function Step({ step }: { step: StepContent }) {
  return (
    <section
      aria-labelledby={step.id}
      className="grid gap-5 border-t-2 border-sign-ink pt-8 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] xl:gap-16"
    >
      <h2
        id={step.id}
        className="text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-extrabold tracking-[-0.03em] text-balance"
      >
        {step.heading}
      </h2>
      <div className="grid min-w-0 content-start gap-5 text-lg leading-relaxed font-medium text-timetable-grey">
        {step.body}
        {step.code && (
          <CodeBlock code={step.code.code} label={step.code.label} />
        )}
        {step.command && (
          <div>
            <CopyCommand
              command={step.command.command}
              label={step.command.label}
            />
          </div>
        )}
      </div>
    </section>
  );
}
