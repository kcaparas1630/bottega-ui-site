import Link from "next/link";
import { readPackageFigures, readReleases } from "@/shared/package-facts";
import { TeachAgentButton } from "@/features/teach-agent";
import { CodeBlock } from "@/shared/ui";
import { llmsText } from "@/shared/llms-text";
import { siteAddress } from "@/shared/site-map";
import { commissionFor } from "../model/commissions";
import { stationAt, stations } from "../model/stations";
import { JobLine } from "./job-line";
import { ReceiptFigure } from "./receipt-figure";
import { Station } from "./station";

const radio = commissionFor("radio");

function themeLines(theme: object) {
  return Object.entries(theme).map(
    ([part, values]) => `  ${part}: ${JSON.stringify(values)},`,
  );
}

const themeCode = [
  `import { themeVariables } from "bottega-ui/tokens";`,
  "",
  `// ${radio.client}, the dark look above. This is all of it.`,
  "const look = themeVariables({",
  ...themeLines(radio.theme),
  "});",
].join("\n");

function Receipt({ figure, label }: { figure: number; label: string }) {
  return (
    <div className="ticket-field ticket-field--receipt">
      <dt>{label}</dt>
      <dd>
        <ReceiptFigure figure={figure} />
      </dd>
    </div>
  );
}

function plainText(summary: string) {
  return summary.replaceAll("`", "");
}

const llmsOpening = llmsText(siteAddress)
  .split("\n")
  .filter(Boolean)
  .slice(0, 3)
  .join("\n");

export function StationsSection() {
  const figures = readPackageFigures();
  const latest = readReleases()[0];
  const repair = latest.parts[0].notes[0];

  return (
    <section
      aria-labelledby="workshop"
      className="bg-stone-ground px-6 py-20 text-sign-ink md:px-14 md:py-28"
    >
      <div className="mx-auto grid max-w-[92rem] gap-12">
        <div className="grid items-end gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <h2
            id="workshop"
            data-split-lines
            className="max-w-[14ch] text-[clamp(2.75rem,7vw,6rem)] leading-[0.9] font-extrabold tracking-[-0.04em] text-balance"
          >
            Your job, through the workshop.
          </h2>
          <p className="max-w-[28rem] text-lg leading-relaxed font-medium">
            <dfn className="bg-line-yellow px-1.5 font-extrabold text-on-yellow not-italic">
              bottega
            </dfn>
            , noun, Italian. A workshop where a master&apos;s pieces are made,
            and where apprentices learn by making them.
          </p>
        </div>
        <div className="grid items-center gap-x-10 gap-y-4 lg:grid-cols-[auto_minmax(0,1fr)]">
          <JobLine whereabouts="on the floor" />
          <nav aria-label="The workshop's stations">
            <ol className="route">
              {stations.map((station) => (
                <li key={station.key}>
                  <a href={`#station-${station.key}`}>{station.name}</a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
        <ol className="grid">
          <Station
            station={stationAt("materials")}
            stamp={{
              word: "Issued",
              line: "tokens",
              label: "Stamped at Materials: issued, tokens",
            }}
          >
            <CodeBlock code={themeCode} label="A whole look" />
          </Station>
          <Station
            station={stationAt("inspection")}
            stamp={{
              word: "Pass",
              line: `v${figures.version}`,
              label: `Stamped at Inspection: passed ${String(figures.browserTests)} browser tests`,
            }}
          >
            <dl className="receipts">
              <Receipt figure={figures.browserTests} label="Browser tests" />
              <Receipt
                figure={figures.screenshotStates}
                label="States compared by screenshot"
              />
              <Receipt
                figure={figures.accessibilityViolations}
                label="Problems found by axe"
              />
            </dl>
          </Station>
          <Station
            station={stationAt("repairs")}
            stamp={{
              word: "Serviced",
              line: `v${latest.version}`,
              label: `Stamped at Repairs: serviced in version ${latest.version}`,
            }}
          >
            <dl className="receipts receipts--one">
              <div className="ticket-field">
                <dt>Latest repair, {latest.version}</dt>
                <dd>{plainText(repair.summary)}</dd>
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
            station={stationAt("apprentices")}
            stamp={{
              word: "Taught",
              line: "llms.txt",
              label: "Stamped at Apprentices: taught, through llms.txt",
            }}
          >
            <div className="grid gap-5">
              <CodeBlock code={llmsOpening} label="llms.txt, the first lines" />
              <div className="flex flex-wrap items-start gap-x-6 gap-y-2">
                <TeachAgentButton />
                <a
                  className="inline-flex min-h-12 items-center font-bold underline decoration-2 underline-offset-4"
                  href="/llms.txt"
                >
                  Read llms.txt
                </a>
              </div>
            </div>
          </Station>
        </ol>
      </div>
    </section>
  );
}
