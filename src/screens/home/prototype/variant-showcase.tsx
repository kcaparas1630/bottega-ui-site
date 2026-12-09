// PROTOTYPE round 3, throw away. Under the showcase hero: four reasons,
// each with its evidence beside it, then the install. Copy is a draft.
import Link from "next/link";
import type { ReactNode } from "react";
import { releases } from "@/screens/changelog/model/releases";
import { readPackageFigures } from "@/shared/package-facts";
import { CodeBlock } from "@/shared/ui";
import { llmsText } from "@/setup/llms-text";
import { siteAddress } from "@/shared/site-map";
import { ReceiptFigure } from "../ui/receipt-figure";
import { looks } from "./looks";
import { RoundTwoClose } from "./round-two-parts";

const night = looks.find((look) => look.key === "night");

const themeCode = `import { themeVariables } from "bottega-ui/tokens";

// Low Tide FM, the dark look above. This is all of it.
const look = themeVariables(${JSON.stringify(night?.theme, null, 2)});`;

const agentCode = `${llmsText(siteAddress).split("\n").slice(0, 14).join("\n")}\n…`;

function Reason({
  station,
  head,
  body,
  children,
}: {
  station: string;
  head: string;
  body: ReactNode;
  children: ReactNode;
}) {
  return (
    <li
      data-reveal-item
      className="grid items-start gap-x-12 gap-y-6 border-t-2 border-sign-ink pt-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
    >
      <div className="t-stagger grid gap-3">
        <p
          aria-hidden="true"
          className="ws-station t-stagger-line t-stagger-line--1"
        >
          {station}
        </p>
        <h3 className="t-stagger-line t-stagger-line--2 text-[clamp(1.5rem,2.6vw,2.25rem)] leading-tight font-extrabold tracking-[-0.02em]">
          {head}
        </h3>
        <p className="t-stagger-line t-stagger-line--3 max-w-[30rem] text-lg leading-relaxed font-medium text-timetable-grey">
          {body}
        </p>
      </div>
      <div className="min-w-0">{children}</div>
    </li>
  );
}

function Figure({ value, label }: { value: number; label: string }) {
  return (
    <div className="grid gap-1 border-l-2 border-sign-ink pl-4">
      <span className="text-[clamp(2.5rem,5vw,4rem)] leading-none font-extrabold tracking-[-0.04em]">
        <ReceiptFigure figure={value} />
      </span>
      <span className="text-base font-bold text-timetable-grey">{label}</span>
    </div>
  );
}

export function VariantShowcase() {
  const figures = readPackageFigures();
  const latest = releases[0];
  const note = latest.parts[0].notes[0].summary.replaceAll("`", "");

  return (
    <>
      <section className="bg-stone-ground px-6 py-24 text-sign-ink md:px-14 md:py-32">
        <div className="mx-auto grid max-w-[92rem] gap-12">
          <h2
            data-split-lines
            className="max-w-[16ch] text-[clamp(2.5rem,6vw,5rem)] leading-[0.92] font-extrabold tracking-[-0.04em]"
          >
            How the workshop works.
          </h2>
          <ol className="grid gap-14">
            <Reason
              station="Materials"
              head="Themed by tokens"
              body="Colour, type, corners and motion. Set them once and every component follows. The package checks the contrast for you."
            >
              <CodeBlock code={themeCode} label="A whole look" />
            </Reason>
            <Reason
              station="Inspection"
              head="Tested in a real browser"
              body="Arrow keys, focus and errors read aloud are checked on every change, in the browsers your visitors use."
            >
              <div className="grid gap-8 sm:grid-cols-3">
                <Figure value={figures.browserTests} label="browser tests" />
                <Figure
                  value={figures.screenshotStates}
                  label="states compared by screenshot"
                />
                <Figure
                  value={figures.accessibilityViolations}
                  label="problems found by axe"
                />
              </div>
            </Reason>
            <Reason
              station="Repairs"
              head="Installed, then updated"
              body="It is a dependency. A fix reaches you with npm update, and your look stays where you put it."
            >
              <div className="grid gap-3 rounded-panel border-2 border-sign-ink bg-panel-white p-6">
                <p className="text-base font-extrabold">
                  Latest release, {latest.version}
                </p>
                <p className="text-base leading-relaxed font-medium">{note}</p>
                <Link
                  className="inline-flex min-h-11 w-fit items-center font-bold underline decoration-2 underline-offset-4"
                  href="/changelog"
                >
                  Read the changelog
                </Link>
              </div>
            </Reason>
            <Reason
              station="Apprentices"
              head="Readable by agents"
              body="A workshop takes apprentices. Every page is also plain Markdown, indexed in one llms.txt, so your agent learns the parts before it uses them."
            >
              <CodeBlock code={agentCode} label="llms.txt, the first lines" />
            </Reason>
          </ol>
        </div>
      </section>
      <RoundTwoClose ground="yellow" />
    </>
  );
}
