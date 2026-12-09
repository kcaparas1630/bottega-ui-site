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

export function RoundTwoClose({ ground }: { ground: "ink" | "yellow" }) {
  const onInk = ground === "ink";

  return (
    <section
      className={`${onInk ? "bg-sign-ink text-panel-white" : "bg-line-yellow text-sign-ink"} px-6 py-24 md:px-14 md:py-36`}
    >
      <div className="mx-auto grid max-w-6xl gap-16">
        <div className="t-stagger grid gap-8">
          <h2 className="t-stagger-line t-stagger-line--1 text-[clamp(3.5rem,11vw,10rem)] leading-[0.86] font-extrabold tracking-[-0.05em] text-balance">
            Start with one install.
          </h2>
          <div className="t-stagger-line t-stagger-line--2 flex flex-wrap items-center gap-3.5">
            <GetStartedLink />
            <CopyCommand
              command="npm install bottega-ui"
              label="the install command"
              tone={onInk ? "ink" : "stone"}
            />
          </div>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-2">
          <CodeBlock code={startCode} label="Install and use" />
          <div className="grid gap-10">
            <div className="grid gap-3">
              <h3 className="text-xl font-extrabold">What it does not do</h3>
              <ul className="grid gap-2 text-base font-medium">
                {allLimits.map((limit) => (
                  <li key={limit.title}>
                    <strong>{limit.title}.</strong> {limit.detail}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-3">
              <h3 className="text-xl font-extrabold">
                Lighthouse, on this site
              </h3>
              <p className="text-base font-medium">
                Accessibility 100. Best practices 100. SEO 100. (Draft: a first
                local run.)
              </p>
            </div>
            <p className="flex flex-wrap gap-x-6 gap-y-2 text-base font-bold">
              <Link
                className="underline decoration-2 underline-offset-4"
                href="/docs"
              >
                Read the docs
              </Link>
              <Link
                className="underline decoration-2 underline-offset-4"
                href="/make-it-yours"
              >
                Make it yours
              </Link>
              <a
                className="underline decoration-2 underline-offset-4"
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
