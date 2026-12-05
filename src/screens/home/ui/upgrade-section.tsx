import { CopyCommand } from "@/features/copy-command";
import { CodeBlock } from "@/shared/ui";
import { upgradeSteps, usage } from "../model/home-content";
import { sectionHeading, sectionLead } from "./type-scale";

export function UpgradeSection() {
  return (
    <section
      aria-labelledby="upgrade"
      className="px-9 pt-36 pb-28 md:px-[88px]"
    >
      <div className="grid max-w-6xl gap-16">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div className="grid gap-5">
            <h2 data-reveal-item id="upgrade" className={sectionHeading}>
              Upgrade, don&apos;t fork.
            </h2>
            <p data-reveal-item className={`max-w-[38rem] ${sectionLead}`}>
              Copy-paste kits hand you the code and leave you to keep it.
              bottega-ui is a package: it keeps getting better in every app at
              once.
            </p>
          </div>
          <div data-reveal-item className="min-w-0">
            <CodeBlock code={usage} label="Using bottega-ui" />
          </div>
        </div>

        <ol className="grid gap-10 lg:grid-cols-3 lg:gap-8">
          {upgradeSteps.map((step) => (
            <li
              data-reveal-item
              key={step.heading}
              className="grid content-start gap-4 border-t-2 border-sign-ink pt-6"
            >
              <h3 className="text-2xl font-extrabold tracking-[-0.02em]">
                {step.heading}
              </h3>
              <p className="text-base leading-relaxed font-medium text-timetable-grey">
                {step.body}
              </p>
              {step.command && (
                <CopyCommand command={step.command} label={step.label} />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
