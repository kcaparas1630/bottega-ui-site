import Link from "next/link";
import { CopyCommand } from "@/features/copy-command";
import { CodeBlock, GetStartedLink } from "@/shared/ui";
import { JobLine } from "./job-line";

const startCode = `/* app/globals.css */
@import "tailwindcss";
@import "bottega-ui/styles.css";

// any client component
import { Switch } from "bottega-ui";

<Switch label="Gift wrap" />`;

const onwards = [
  { href: "/docs", label: "Read the docs" },
  { href: "/make-it-yours", label: "Make it yours" },
  { href: "/llms.txt", label: "llms.txt for your agent" },
];

export function CollectionDesk() {
  return (
    <section
      aria-labelledby="collect"
      className="collection-desk bg-sign-ink px-6 py-20 text-panel-white md:px-14 md:py-28"
    >
      <div className="mx-auto grid max-w-[92rem] gap-14">
        <div className="grid gap-6">
          <JobLine whereabouts="ready for collection" />
          <h2
            id="collect"
            className="text-[clamp(3.5rem,12vw,11rem)] leading-[0.84] font-extrabold tracking-[-0.04em] text-balance"
          >
            Collect your order.
          </h2>
          <div className="flex flex-wrap items-start gap-3.5">
            <GetStartedLink />
            <CopyCommand
              command="npm install bottega-ui"
              label="the install command"
              tone="ink"
            />
          </div>
        </div>
        <div aria-hidden="true" className="perforation" />
        <div className="grid items-start gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
          <div className="grid min-w-0 gap-5">
            <h3 className="text-xl font-extrabold">Your first component</h3>
            <div className="rounded-panel border-2 border-panel-white/25">
              <CodeBlock code={startCode} label="Your first component" />
            </div>
          </div>
          <div className="grid gap-5">
            <h3 className="text-xl font-extrabold">Then</h3>
            <p className="grid justify-items-start gap-2 text-base font-bold">
              {onwards.map((link) => (
                <Link
                  key={link.href}
                  className="inline-flex min-h-11 items-center underline decoration-2 underline-offset-4"
                  href={link.href}
                >
                  {link.label}
                </Link>
              ))}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
