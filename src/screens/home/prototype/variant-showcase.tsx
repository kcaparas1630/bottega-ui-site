// PROTOTYPE round 5, throw away. Under the hero the job travels the
// workshop: four stations, each with its evidence and its stamp, then the
// collection desk. Copy is a draft.
import Link from "next/link";
import type { ReactNode } from "react";
import { releases } from "@/screens/changelog/model/releases";
import { readPackageFigures } from "@/shared/package-facts";
import { CodeBlock } from "@/shared/ui";
import { llmsText } from "@/setup/llms-text";
import { siteAddress } from "@/shared/site-map";
import { CopyCommand } from "@/features/copy-command";
import { GetStartedLink } from "@/shared/ui";
import { ReceiptFigure } from "../ui/receipt-figure";
import { JobLine, StationStamp } from "./job-ticket";
import { looks } from "./looks";
import { allLimits } from "./prototype-parts";

const night = looks.find((look) => look.key === "night");

const themeCode = `import { themeVariables } from "bottega-ui/tokens";

// Low Tide FM, the dark look above. This is all of it.
const look = themeVariables(${JSON.stringify(night?.theme, null, 2)});`;

const agentCode = `${llmsText(siteAddress).split("\n").slice(0, 14).join("\n")}\n…`;

const startCode = `/* app/globals.css */
@import "tailwindcss";
@import "bottega-ui/styles.css";

// any client component
import { Switch } from "bottega-ui";

<Switch label="Gift wrap" />`;

const shownLimits = allLimits.map((limit) =>
  limit.title === "No dark theme yet"
    ? {
        title: "No built-in dark mode",
        detail: "It ships one theme. A dark look is yours to set with tokens.",
      }
    : limit.title === "A small set"
      ? {
          title: "A small set",
          detail: limit.detail.replace(", not hundreds", ""),
        }
      : limit,
);

const route = ["Materials", "Inspection", "Repairs", "Apprentices"];

function Station({
  number,
  station,
  head,
  body,
  stamp,
  children,
}: {
  number: number;
  station: string;
  head: string;
  body: ReactNode;
  stamp: { word: string; ring: string; small: string };
  children: ReactNode;
}) {
  return (
    <li
      id={`station-${station.toLowerCase()}`}
      data-reveal-item
      className="ws-stop"
    >
      <div className="ws-stop-mark">
        <span aria-hidden="true" className="ws-stop-no">
          0{number}
        </span>
        <StationStamp
          {...stamp}
          label={`Stamped at ${station}: ${stamp.word.toLowerCase()}`}
        />
      </div>
      <div className="grid min-w-0 items-start gap-x-12 gap-y-6 xl:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="grid gap-3">
          <p className="ws-station">{station}</p>
          <h3 className="text-[clamp(1.5rem,2.4vw,2.125rem)] leading-tight font-extrabold tracking-[-0.02em]">
            {head}
          </h3>
          <p className="max-w-[30rem] text-lg leading-relaxed font-medium text-timetable-grey">
            {body}
          </p>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </li>
  );
}

function Figure({ value, label }: { value: number; label: string }) {
  return (
    <div className="ws-field ws-field--figure">
      <dt>{label}</dt>
      <dd>
        <ReceiptFigure figure={value} />
      </dd>
    </div>
  );
}

export function VariantShowcase() {
  const figures = readPackageFigures();
  const latest = releases[0];
  const note = latest.parts[0].notes[0].summary.replaceAll("`", "");

  return (
    <>
      <section className="ws-floor bg-stone-ground px-6 py-20 text-sign-ink md:px-14 md:py-28">
        <div className="mx-auto grid max-w-[92rem] gap-12">
          <div className="grid items-end gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <h2
              data-split-lines
              className="max-w-[14ch] text-[clamp(2.75rem,7vw,6rem)] leading-[0.9] font-extrabold tracking-[-0.04em]"
            >
              Your job, through the workshop.
            </h2>
            <p className="ws-definition">
              <b>bottega</b>, noun, Italian. A workshop where a master's pieces
              are made, and where apprentices learn by making them.
            </p>
          </div>
          <div className="ws-rail">
            <JobLine note="on the floor" />
            <ol className="ws-route">
              {route.map((stop) => (
                <li key={stop}>
                  <a href={`#station-${stop.toLowerCase()}`}>{stop}</a>
                </li>
              ))}
            </ol>
          </div>
          <ol className="grid">
            <Station
              number={1}
              station="Materials"
              head="Themed by tokens"
              body="Colour, type, corners and motion. Set them once and every component follows. The package checks the contrast for you."
              stamp={{
                word: "ISSUED",
                ring: "MATERIALS · TOKENS ONLY · NO OVERRIDES ·",
                small: "tokens",
              }}
            >
              <CodeBlock code={themeCode} label="A whole look" />
            </Station>
            <Station
              number={2}
              station="Inspection"
              head="Tested in a real browser"
              body="Arrow keys, focus and errors read aloud are checked on every change, in the browsers your visitors use."
              stamp={{
                word: "PASS",
                ring: `INSPECTED IN A REAL BROWSER · ${String(figures.browserTests)} TESTS ·`,
                small: `v${figures.version}`,
              }}
            >
              <dl className="ws-sheet">
                <Figure value={figures.browserTests} label="Browser tests" />
                <Figure
                  value={figures.screenshotStates}
                  label="States compared by screenshot"
                />
                <Figure
                  value={figures.accessibilityViolations}
                  label="Problems found by axe"
                />
              </dl>
            </Station>
            <Station
              number={3}
              station="Repairs"
              head="Installed, then updated"
              body="It is a dependency. A fix reaches you with npm update, and your look stays where you put it."
              stamp={{
                word: "SERVICED",
                ring: "REPAIRS · ONE NPM UPDATE · LOOK UNTOUCHED ·",
                small: `v${latest.version}`,
              }}
            >
              <dl className="ws-sheet ws-sheet--one">
                <div className="ws-field">
                  <dt>Latest repair, {latest.version}</dt>
                  <dd>{note}</dd>
                </div>
              </dl>
              <Link
                className="mt-3 inline-flex min-h-11 w-fit items-center font-bold underline decoration-2 underline-offset-4"
                href="/changelog"
              >
                Read the changelog
              </Link>
            </Station>
            <Station
              number={4}
              station="Apprentices"
              head="Readable by agents"
              body="A workshop takes apprentices. Every page is also plain Markdown, indexed in one llms.txt, so your agent learns the parts before it uses them."
              stamp={{
                word: "BRIEFED",
                ring: "APPRENTICES · EVERY PAGE AS MARKDOWN ·",
                small: "llms.txt",
              }}
            >
              <CodeBlock code={agentCode} label="llms.txt, the first lines" />
            </Station>
          </ol>
        </div>
      </section>

      <section
        data-sweep
        className="ws-desk bg-line-yellow px-6 py-20 text-sign-ink md:px-14 md:py-28"
      >
        <div className="mx-auto grid max-w-[92rem] gap-14">
          <div className="grid gap-6">
            <JobLine note="ready for collection" />
            <h2 className="text-[clamp(3.5rem,12vw,11rem)] leading-[0.84] font-extrabold tracking-[-0.05em] text-balance">
              Collect your order.
            </h2>
            <div className="proto-close-actions flex flex-wrap items-center gap-3.5">
              <GetStartedLink />
              <CopyCommand
                command="npm install bottega-ui"
                label="the install command"
                tone="stone"
              />
            </div>
          </div>
          <div className="ws-perf" aria-hidden="true" />
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <CodeBlock code={startCode} label="Install and use" />
            <div className="grid gap-10">
              <div className="grid gap-3">
                <h3 className="ws-label ws-label--big">
                  What the workshop does not make
                </h3>
                <ul className="grid gap-2 text-base font-medium">
                  {shownLimits.map((limit) => (
                    <li key={limit.title}>
                      <strong>{limit.title}.</strong> {limit.detail}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid gap-3">
                <h3 className="ws-label ws-label--big">Colophon</h3>
                <ol className="ws-colophon">
                  <li>
                    {figures.components} components in {figures.families}{" "}
                    families, version {figures.version}, on npm.
                  </li>
                  <li>
                    Every piece on this page is the package itself, running.
                    None of it is a picture.
                  </li>
                  <li>
                    The four commissions above differ by their theme tokens and
                    nothing else.
                  </li>
                </ol>
              </div>
              <p className="flex flex-wrap gap-x-6 gap-y-2 text-base font-bold">
                <Link
                  className="inline-flex min-h-11 items-center underline decoration-2 underline-offset-4"
                  href="/docs"
                >
                  Read the docs
                </Link>
                <Link
                  className="inline-flex min-h-11 items-center underline decoration-2 underline-offset-4"
                  href="/make-it-yours"
                >
                  Make it yours
                </Link>
                <a
                  className="inline-flex min-h-11 items-center underline decoration-2 underline-offset-4"
                  href="/llms.txt"
                >
                  llms.txt for your agent
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
