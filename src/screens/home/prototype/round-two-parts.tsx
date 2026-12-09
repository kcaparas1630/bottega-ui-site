// PROTOTYPE round 2, throw away. The four pillars and the close, shared by
// variants E, F and G. Copy is a draft for Kent. The Lighthouse line is a
// first local measurement, not a published figure.
import "./transitions.css";
import Link from "next/link";
import { CopyCommand } from "@/features/copy-command";
import { CodeBlock, GetStartedLink } from "@/shared/ui";
import { allLimits } from "./prototype-parts";

export { pillars } from "./pillars";

const startCode = `/* app/globals.css */
@import "tailwindcss";
@import "bottega-ui/styles.css";

// any client component
import { Switch } from "bottega-ui";

<Switch label="Gift wrap" />`;

// The package ships one theme; a dark look is the visitor's to make, as the
// hero shows, so the limit is worded as what is missing: a built-in switch.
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

export function RoundTwoClose({ ground }: { ground: "ink" | "yellow" }) {
  const onInk = ground === "ink";

  return (
    <section
      data-sweep
      className={`${onInk ? "bg-sign-ink text-panel-white" : "bg-line-yellow text-sign-ink"} px-6 py-24 md:px-14 md:py-36`}
    >
      <div className="mx-auto grid max-w-6xl gap-16">
        <div className="t-stagger grid gap-8">
          <h2 className="t-stagger-line t-stagger-line--1 text-[clamp(3.5rem,11vw,10rem)] leading-[0.86] font-extrabold tracking-[-0.05em] text-balance">
            Start with one install.
          </h2>
          <div className="t-stagger-line t-stagger-line--2">
            <div className="proto-close-actions flex flex-wrap items-center gap-3.5">
              <GetStartedLink />
              <CopyCommand
                command="npm install bottega-ui"
                label="the install command"
                tone={onInk ? "ink" : "stone"}
              />
            </div>
          </div>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-2">
          <CodeBlock code={startCode} label="Install and use" />
          <div className="grid gap-10">
            <div className="grid gap-3">
              <h3 className="text-xl font-extrabold">What it does not do</h3>
              <ul className="grid gap-2 text-base font-medium">
                {shownLimits.map((limit) => (
                  <li key={limit.title}>
                    <strong>{limit.title}.</strong> {limit.detail}
                  </li>
                ))}
              </ul>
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
  );
}
