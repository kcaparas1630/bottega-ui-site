import { CopyCommand } from "@/features/copy-command";
import { readPackageFigures } from "@/shared/package-facts";
import { MotionProof, StatesProof } from "./proofs";
import { ProofPanel, Rule } from "./rule";

function TestFigures({
  figures,
}: {
  figures: { title: string; figure: number }[];
}) {
  return (
    <dl className="grid grid-cols-2 gap-6">
      {figures.map((row) => (
        <div
          key={row.title}
          className="grid gap-2 border-t-[6px] border-sign-ink pt-4"
        >
          <dd
            data-count
            className="text-[clamp(3.5rem,8vw,6rem)] leading-none font-extrabold tracking-[-0.05em] tabular-nums"
          >
            {row.figure}
          </dd>
          <dt className="text-base font-bold text-timetable-grey">
            {row.title}
          </dt>
        </div>
      ))}
    </dl>
  );
}

export function DesignedRules() {
  const figures = readPackageFigures();
  const testFigures = [
    { title: "tests, passing", figure: figures.tests },
    {
      title: "accessibility violations",
      figure: figures.accessibilityViolations,
    },
  ];

  return (
    <>
      <Rule
        title="Every state is designed."
        proof={
          <ProofPanel>
            <StatesProof />
          </ProofPanel>
        }
      >
        A component is finished when its last state is: hover, keyboard focus,
        pressed, disabled, loading, invalid, empty and long text.
      </Rule>

      <Rule
        title="Motion has a reason."
        proof={
          <ProofPanel>
            <MotionProof />
          </ProofPanel>
        }
      >
        Each animation explains a change, and nothing loops for decoration.
      </Rule>

      <Rule
        title="Accessibility is checked by tests."
        proof={<TestFigures figures={testFigures} />}
      >
        {figures.tests} tests run on every change, and the accessibility checker
        reports {figures.accessibilityViolations} violations.
      </Rule>

      <Rule title="Nothing is there by default.">
        There&apos;s no gradient headline, no glass card, no sparkle icon, and
        no typeface used because it came with the framework.
      </Rule>

      <Rule
        title="You install it and upgrade it."
        proof={
          <CopyCommand
            command="npm install bottega-ui"
            label="the install command"
          />
        }
      >
        You don&apos;t copy it into your app and maintain it yourself.
      </Rule>
    </>
  );
}
