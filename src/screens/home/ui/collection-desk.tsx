import Link from "next/link";
import { limits, readPackageFigures } from "@/shared/package-facts";
import { CodeBlock } from "@/shared/ui";
import { InstallActions } from "./install-actions";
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
  const figures = readPackageFigures();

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
            className="text-[clamp(3.5rem,12vw,11rem)] leading-[0.84] font-extrabold tracking-[-0.05em] text-balance"
          >
            Collect your order.
          </h2>
          <InstallActions tone="ink" />
        </div>
        <div aria-hidden="true" className="perforation" />
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div className="rounded-panel border-2 border-panel-white/25">
            <CodeBlock code={startCode} label="Install and use" />
          </div>
          <div className="grid gap-10">
            <div className="grid gap-3">
              <h3 className="text-xl font-extrabold">
                What the workshop does not make
              </h3>
              <ul className="grid gap-2 text-base leading-relaxed font-medium text-panel-white/70">
                {limits.map((limit) => (
                  <li key={limit.title}>
                    <strong className="text-panel-white">{limit.title}.</strong>{" "}
                    {limit.detail}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-3">
              <h3 className="text-xl font-extrabold">Colophon</h3>
              <ol className="colophon text-panel-white/70">
                <li>
                  {figures.components} components in {figures.families}{" "}
                  families, version {figures.version}, on npm.
                </li>
                <li>
                  Every piece on this page is the package itself, running. None
                  of it is a picture.
                </li>
                <li>
                  The four commissions differ by their theme tokens and nothing
                  else.
                </li>
              </ol>
            </div>
            <p className="flex flex-wrap gap-x-6 gap-y-2 text-base font-bold">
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
