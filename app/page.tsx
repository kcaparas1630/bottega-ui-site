import { CopyCommand } from "./_home/copy-command";
import { SwitchHero } from "./_home/switch-hero";
import {
  ForwardDemo,
  MotionDemo,
  Receipts,
  StatesDemo,
} from "./_home/promise-demos";
import { StartBuilding } from "./_home/start-building";

const receipts = [
  {
    title: "181 component tests",
    detail:
      "From the last full test run: keyboard, focus and every state, most of them in a real browser",
    value: "Passing",
  },
  {
    title: "111 screenshot states",
    detail: "Compared pixel for pixel on every change",
    value: "Matching",
  },
  {
    title: "Accessibility scans of every state",
    detail: "axe, on every component, in every test run",
    value: "0 violations",
  },
  {
    title: "15 components in 8 families",
    detail: "Version 0.1.0, published under the MIT licence",
    value: "On npm",
  },
] as const;

const limits = [
  {
    title: "No dark theme yet",
    detail:
      "The house language has one theme today; a dark one has not been designed.",
  },
  {
    title: "No dialog, popover or tooltip yet",
    detail:
      "Overlays and navigation come in the next tranche: dialog, popover, tooltip, tabs, menu and more.",
  },
  {
    title: "React and Tailwind CSS v4 only",
    detail: "It assumes both and nothing more about your app.",
  },
  {
    title: "A package, not copy-paste",
    detail:
      "You install it and upgrade it. Taking a component's source is the last resort, not the start.",
  },
] as const;

const promises = [
  {
    heading: "Designed to the last state.",
    body: "Hover, focus, pressed, disabled, invalid, loading, mixed. Every state is drawn on purpose, never left to the browser or to whatever the other states happen to produce.",
    Demo: StatesDemo,
  },
  {
    heading: "Motion that means something.",
    body: "The line travels, the stop arrives, going back returns quicker than it left. Nothing moves to decorate. With reduced motion every change is instant, and still clear.",
    Demo: MotionDemo,
  },
  {
    heading: "Accessible, and proven.",
    body: "Every component is driven by keyboard in a real browser and scanned for accessibility before it ships. The carousel, built from scratch, has also had a screen-reader pass by a person.",
    Demo: ForwardDemo,
  },
] as const;

const upgradeSteps = [
  {
    heading: "Install it.",
    body: "One package, one stylesheet. Your app gets the whole house language at once.",
    command: "npm install bottega-ui",
  },
  {
    heading: "Upgrade it.",
    body: "Fixes and new states arrive in every app that uses it, with a version bump, not a merge.",
    command: "npm update bottega-ui",
  },
  {
    heading: "Eject one, when you must.",
    body: "Props, class slots and tokens cover most changes. For the rest, you will be able to take one component's source and keep upgrading all the others. The registry that makes this one command is coming next.",
    command: null,
  },
] as const;

export default function Home() {
  return (
    <main>
      <SwitchHero />

      <section
        aria-labelledby="problem"
        className="px-9 pt-32 pb-32 md:px-[88px]"
      >
        <div className="grid max-w-6xl gap-8">
          <h2
            id="problem"
            className="max-w-4xl text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.92] font-extrabold tracking-[-0.04em] text-balance"
          >
            Every app is starting to look the same.
          </h2>
          <p className="max-w-[38rem] text-xl leading-relaxed font-medium text-timetable-grey">
            The same neutral kit, the same default focus ring, the same
            generated landing page. Defaults are fine until they are
            everyone&apos;s. bottega-ui draws the line on the other side of
            them.
          </p>
        </div>
      </section>

      <section
        aria-label="Three promises"
        className="bg-line-yellow px-9 py-28 md:px-[88px]"
      >
        <div className="grid gap-24">
          {promises.map(({ heading, body, Demo }, index) => (
            <article
              key={heading}
              className="grid items-center gap-10 lg:grid-cols-2 lg:gap-24"
            >
              <div
                className={`grid max-w-[34rem] gap-5 ${index % 2 === 1 ? "lg:order-2" : ""}`}
              >
                <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.92] font-extrabold tracking-[-0.04em] text-balance">
                  {heading}
                </h2>
                <p className="text-lg leading-relaxed font-medium text-sign-ink/80">
                  {body}
                </p>
              </div>
              <div className="rounded-panel border-2 border-sign-ink bg-panel-white p-6 md:p-10">
                <Demo />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="upgrade"
        className="px-9 pt-40 pb-24 md:px-[88px]"
      >
        <div className="grid max-w-6xl gap-14">
          <div className="grid gap-5">
            <h2
              id="upgrade"
              className="text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.92] font-extrabold tracking-[-0.04em]"
            >
              Upgrade, don&apos;t fork.
            </h2>
            <p className="max-w-[38rem] text-xl leading-relaxed font-medium text-timetable-grey">
              Copy-paste kits hand you the code and leave you to keep it.
              bottega-ui is a package: it keeps getting better in every app at
              once.
            </p>
          </div>
          <ol className="grid gap-10 lg:grid-cols-3 lg:gap-8">
            {upgradeSteps.map((step) => (
              <li
                key={step.heading}
                className="grid content-start gap-4 border-t-2 border-sign-ink pt-6"
              >
                <h3 className="text-2xl font-extrabold tracking-[-0.02em]">
                  {step.heading}
                </h3>
                <p className="text-base leading-relaxed font-medium text-timetable-grey">
                  {step.body}
                </p>
                {step.command && <CopyCommand command={step.command} />}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="receipts" className="px-9 py-24 md:px-[88px]">
        <div className="grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div className="grid content-start gap-5">
            <h2
              id="receipts"
              className="text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[0.95] font-extrabold tracking-[-0.035em]"
            >
              Receipts, not reviews.
            </h2>
            <p className="text-lg leading-relaxed font-medium text-timetable-grey">
              No testimonials, no logos. These are the numbers for version
              0.1.0, from the package&apos;s own checks, and anyone can run
              them.
            </p>
            <a
              href="https://github.com/kcaparas1630/bottega-ui"
              className="w-fit text-base font-bold underline decoration-2 underline-offset-4"
            >
              Read the tests on GitHub
            </a>
          </div>
          <Receipts receipts={receipts} />
        </div>
      </section>

      <section aria-labelledby="scope" className="px-9 py-24 md:px-[88px]">
        <div className="grid max-w-6xl gap-12">
          <div className="grid max-w-[44rem] gap-5">
            <h2
              id="scope"
              className="text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.92] font-extrabold tracking-[-0.04em]"
            >
              What it isn&apos;t.
            </h2>
            <p className="text-xl leading-relaxed font-medium text-timetable-grey">
              Not a big neutral kit. Fifteen components, each designed to the
              last state, rather than fifty you restyle.
            </p>
          </div>
          <dl className="grid max-w-5xl gap-y-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-x-16">
            {limits.map((limit) => (
              <div key={limit.title} className="contents">
                <dt className="text-[clamp(1.5rem,2.4vw,2rem)] leading-tight font-extrabold tracking-[-0.02em]">
                  {limit.title}
                </dt>
                <dd className="-mt-5 text-lg leading-relaxed font-medium text-timetable-grey md:mt-0">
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
          <h2
            id="close"
            className="max-w-5xl text-[clamp(3rem,7vw,6.5rem)] leading-[0.9] font-extrabold tracking-[-0.04em] text-balance"
          >
            Are you ready to make it yours?
          </h2>
          <StartBuilding />
        </div>
      </section>
    </main>
  );
}
