import { CopyCommand } from "./copy-command";
import { SwitchHero } from "./_home/switch-hero";
import { PromiseDemo } from "./_home/promise-demo";
import { HomeMotion } from "./_home/home-motion";
import { ReceiptFigure } from "./_home/receipt-figure";
import { readReceipts } from "./_home/receipts";
import { componentCount } from "./docs/families";
import { CodeBlock } from "./code-block";
import { StartBuilding } from "./_home/start-building";

const limits = [
  {
    title: "No dark theme yet",
    detail:
      "The house language has one theme today; a dark one has not been designed.",
  },
  {
    title: "No dialog, popover or tooltip yet",
    detail:
      "Overlays and navigation come in the next release: dialog, popover, tooltip, tabs, menu and more.",
  },
  {
    title: "React and Tailwind CSS v4 only",
    detail: "It assumes both and nothing more about your app.",
  },
] as const;

const promises = [
  {
    heading: "Designed to the last state.",
    body: "Hover, focus, pressed, disabled, invalid, loading, mixed. Every state is drawn on purpose, never left to the browser or to whatever the other states happen to produce.",
    demo: "states",
    slot: "min-h-[19rem]",
  },
  {
    heading: "Motion that means something.",
    body: "The line travels, the stop arrives, going back returns quicker than it left. Nothing moves to decorate. With reduced motion every change is instant, and still clear.",
    demo: "motion",
    slot: "min-h-[9.5rem]",
  },
  {
    heading: "Accessible, and proven.",
    body: "Every component is driven by keyboard in a real browser and scanned for accessibility before it ships.",
    demo: "forward",
    slot: "min-h-[8.5rem]",
  },
] as const;

const lookalikes = [
  { app: "Ledgerly", button: "bg-[#2563eb]", radius: "rounded-lg" },
  { app: "Notebase", button: "bg-[#1d4ed8]", radius: "rounded-md" },
  { app: "Shipwise", button: "bg-[#4f46e5]", radius: "rounded-lg" },
] as const;

const usage = `/* app.css */
@import "tailwindcss";
@import "bottega-ui/styles.css";

/* checkout.tsx */
import { Switch } from "bottega-ui";

<Switch label="Gift wrap" />`;

const upgradeSteps = [
  {
    heading: "Install it.",
    body: "One package, one stylesheet. Your app gets the whole house language at once.",
    command: "npm install bottega-ui",
    label: "the install command",
  },
  {
    heading: "Upgrade it.",
    body: "Fixes and new states arrive in every app that uses it, with a version bump, not a merge.",
    command: "npm update bottega-ui",
    label: "the update command",
  },
  {
    heading: "Eject one, when you must.",
    body: "Props and your own classes cover most changes. For the rest, you will be able to take one component's source and keep upgrading all the others. The registry that makes this one command is coming next.",
    command: null,
    label: null,
  },
] as const;

export default function Home() {
  const receipts = readReceipts();

  return (
    <main id="content" tabIndex={-1}>
      <SwitchHero version={receipts.version} />

      <section
        aria-labelledby="problem"
        className="px-9 pt-28 pb-32 md:px-[88px]"
      >
        <div className="grid max-w-6xl gap-14">
          <div className="grid gap-8">
            <h2 data-reveal-item
              id="problem"
              className="max-w-4xl text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.92] font-extrabold tracking-[-0.04em] text-balance"
            >
              Every app is starting to look the same.
            </h2>
            <p data-reveal-item className="max-w-[38rem] text-xl leading-relaxed font-medium text-timetable-grey">
              The same neutral kit, the same default focus ring, the same
              generated landing page. Defaults are fine until they are
              everyone&apos;s. bottega-ui draws the line on the other side of
              them.
            </p>
          </div>
          <figure className="grid gap-5">
            <div aria-hidden="true" className="grid gap-4 md:grid-cols-3">
              {lookalikes.map((look) => (
                <div data-reveal-item
                  key={look.app}
                  className={`grid gap-3 border border-[#dedede] bg-white p-5 font-[Arial,sans-serif] shadow-[0_1px_3px_rgba(0,0,0,0.08)] ${look.radius}`}
                >
                  <span className="text-sm text-[#666]">{look.app}</span>
                  <span
                    className={`h-9 border border-[#cfcfcf] bg-white ${look.radius}`}
                  />
                  <span
                    className={`inline-flex h-9 w-fit items-center px-4 text-sm text-white ${look.button} ${look.radius}`}
                  >
                    Continue
                  </span>
                </div>
              ))}
            </div>
            <figcaption data-reveal-item className="text-base font-bold text-timetable-grey">
              Three made-up apps, three kits, one look.
            </figcaption>
          </figure>
        </div>
      </section>

      <section
        aria-label="Three promises"
        className="bg-sign-ink px-9 py-28 text-panel-white md:px-[88px]"
      >
        <div className="grid gap-24">
          {promises.map(({ heading, body, demo, slot }, index) => (
            <article
              key={heading}
              className="grid items-center gap-10 lg:grid-cols-2 lg:gap-24"
            >
              <div data-reveal-item
                className={`grid max-w-[34rem] gap-5 ${index % 2 === 1 ? "lg:order-2" : ""}`}
              >
                <h2 className="text-[clamp(2.25rem,3.8vw,3.5rem)] leading-[0.92] font-extrabold tracking-[-0.04em] text-balance">
                  {heading}
                </h2>
                <p className="text-lg leading-relaxed font-medium text-panel-white/70">
                  {body}
                </p>
              </div>
              <div data-slide={index % 2 === 1 ? "left" : "right"} className="rounded-panel bg-panel-white p-6 text-sign-ink md:p-10">
                <PromiseDemo name={demo} className={`grid content-center ${slot}`} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="upgrade"
        className="px-9 pt-36 pb-28 md:px-[88px]"
      >
        <div className="grid max-w-6xl gap-16">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
            <div className="grid gap-5">
              <h2 data-reveal-item
                id="upgrade"
                className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.92] font-extrabold tracking-[-0.04em] text-balance"
              >
                Upgrade, don&apos;t fork.
              </h2>
              <p data-reveal-item className="max-w-[38rem] text-xl leading-relaxed font-medium text-timetable-grey">
                Copy-paste kits hand you the code and leave you to keep it.
                bottega-ui is a package: it keeps getting better in every app
                at once.
              </p>
            </div>
            <div data-reveal-item className="min-w-0">
              <CodeBlock code={usage} label="Using bottega-ui" />
            </div>
          </div>
          <ol className="grid gap-10 lg:grid-cols-3 lg:gap-8">
            {upgradeSteps.map((step) => (
              <li data-reveal-item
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

      <section data-sweep
        aria-labelledby="receipts"
        className="bg-line-yellow px-9 py-28 md:px-[88px]"
      >
        <div className="grid max-w-6xl gap-16">
          <div className="grid max-w-[44rem] gap-5">
            <h2 data-reveal-item
              id="receipts"
              className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.92] font-extrabold tracking-[-0.04em] text-balance"
            >
              Receipts, not reviews.
            </h2>
            <p data-reveal-item className="text-xl leading-relaxed font-medium text-sign-ink/80">
              No testimonials, no logos. These are the numbers for version{" "}
              {receipts.version}, from the package&apos;s own checks, and anyone
              can run them.
            </p>
          </div>
          <dl className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {receipts.rows.map((row) => (
              <div data-reveal-item
                key={row.title}
                className="grid content-start gap-3 border-t-2 border-sign-ink pt-5"
              >
                <dt className="grid gap-2">
                  <span className="text-[clamp(4rem,7vw,6rem)] leading-[0.85] font-extrabold tracking-[-0.04em] tabular-nums">
                    <ReceiptFigure figure={row.figure} />
                  </span>
                  <span className="text-lg leading-snug font-extrabold">
                    {row.title}
                  </span>
                </dt>
                <dd className="text-base leading-relaxed font-medium text-sign-ink/80">
                  {row.detail}
                </dd>
              </div>
            ))}
          </dl>
          <a
            href="https://github.com/kcaparas1630/bottega-ui/tree/main/packages/ui/src/primitives"
            className="inline-flex min-h-11 w-fit items-center text-lg font-bold underline decoration-2 underline-offset-4"
          >
            Read the tests on GitHub
          </a>
        </div>
      </section>

      <section aria-labelledby="scope" className="px-9 pt-32 pb-24 md:px-[88px]">
        <div className="grid max-w-6xl gap-12">
          <div className="grid max-w-[44rem] gap-5">
            <h2 data-reveal-item
              id="scope"
              className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.92] font-extrabold tracking-[-0.04em] text-balance"
            >
              What it isn&apos;t.
            </h2>
            <p data-reveal-item className="text-xl leading-relaxed font-medium text-timetable-grey">
              Not a big neutral kit. {componentCount} components, each designed to the
              last state, rather than fifty you restyle.
            </p>
          </div>
          <dl className="grid max-w-5xl gap-y-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-x-16">
            {limits.map((limit) => (
              <div key={limit.title} className="contents">
                <dt data-reveal-item className="text-[clamp(1.5rem,2.4vw,2rem)] leading-tight font-extrabold tracking-[-0.02em] text-balance">
                  {limit.title}
                </dt>
                <dd data-reveal-item className="-mt-5 text-lg leading-relaxed font-medium text-timetable-grey md:mt-0">
                  {limit.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section
        aria-labelledby="close"
        className="mt-16 bg-sign-ink text-panel-white"
      >
        <div className="grid justify-items-start gap-10 px-9 pt-28 pb-24 md:px-[88px] md:pt-36">
          <h2 data-split-lines
            id="close"
            className="max-w-5xl text-[clamp(3rem,6.5vw,5.5rem)] leading-[0.9] font-extrabold tracking-[-0.04em] text-balance"
          >
            Are you ready to make it yours?
          </h2>
          <div data-reveal-item className="flex flex-wrap items-center gap-3.5">
            <StartBuilding />
            <CopyCommand
              command="npm install bottega-ui"
              label="the install command"
              tone="ink"
            />
          </div>
        </div>
      </section>
      <HomeMotion />
    </main>
  );
}
