import type { Metadata } from "next";
import Link from "next/link";
import { CopyCommand } from "../copy-command";
import { CodeBlock } from "../code-block";
import { installedVersion } from "../_shared/installed-package";
import { componentsOf, familyHref, families } from "./families";

export const metadata: Metadata = {
  title: "Getting started · bottega-ui",
  description:
    "Install bottega-ui, add its stylesheet, use a component, and upgrade it.",
};

const stylesheet = `/* app/globals.css */
@import "tailwindcss";
@import "bottega-ui/styles.css";`;

const usage = `// app/checkout/gift-options.tsx
"use client";

import { Switch } from "bottega-ui";

export function GiftOptions() {
  return <Switch label="Gift wrap" help="Brown paper, no plastic" />;
}`;

const overrides = `<Button className="w-full">Continue</Button>

<Switch
  label="Gift wrap"
  classNames={{ labelText: "text-lg" }}
/>`;

function Step({
  id,
  heading,
  children,
}: {
  id: string;
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="grid gap-5 border-t-2 border-sign-ink pt-8 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] xl:gap-16"
    >
      <h2
        id={id}
        className="text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-extrabold tracking-[-0.03em] text-balance"
      >
        {heading}
      </h2>
      <div className="grid min-w-0 content-start gap-5 text-lg leading-relaxed font-medium text-timetable-grey">
        {children}
      </div>
    </section>
  );
}

export default function GettingStarted() {
  return (
    <div className="grid max-w-6xl gap-16">
      <header className="grid max-w-[46rem] gap-6">
        <h1 className="text-[clamp(3rem,7vw,5.5rem)] leading-[0.9] font-extrabold tracking-[-0.04em]">
          Getting started
        </h1>
        <p className="text-xl leading-relaxed font-medium text-timetable-grey">
          bottega-ui needs React 19 or later and Tailwind CSS v4. It takes
          three steps to install, and one command to upgrade.
        </p>
      </header>

      <Step id="install" heading="Install the package.">
        <p>It brings its own fonts, colours and motion with it.</p>
        <div>
          <CopyCommand
            command="npm install bottega-ui"
            label="the install command"
          />
        </div>
      </Step>

      <Step id="stylesheet" heading="Add the stylesheet.">
        <p>
          Import it once, after Tailwind, in the CSS file your app already
          loads. Tailwind then finds the classes the components use.
        </p>
        <CodeBlock code={stylesheet} label="Adding the stylesheet" />
      </Step>

      <Step id="use" heading="Use a component.">
        <p>
          In the Next.js App Router, use the components from a file that
          starts with <code className="font-mono text-sign-ink">&quot;use client&quot;</code>,
          since they respond to the keyboard and the pointer.
        </p>
        <CodeBlock code={usage} label="Using a component" />
      </Step>

      <Step id="change" heading="Change how one looks.">
        <p>
          Classes you pass in <code className="font-mono text-sign-ink">className</code>{" "}
          win over the package&apos;s own. Components made of several parts
          take <code className="font-mono text-sign-ink">classNames</code>,
          with one entry for each part.
        </p>
        <CodeBlock code={overrides} label="Changing how a component looks" />
      </Step>

      <Step id="upgrade" heading="Upgrade it.">
        <p>
          Fixes and new states arrive with a version bump, in every app that
          uses the package. Each release says what changed and what, if
          anything, you need to rename.
        </p>
        <div>
          <CopyCommand
            command="npm update bottega-ui"
            label="the update command"
          />
        </div>
      </Step>

      <Step id="eject" heading="Eject one, when you must.">
        <p>
          Taking a single component&apos;s source into your app, while the
          others keep upgrading, will be one command with the shadcn
          command-line tool. That registry is not published yet.
        </p>
      </Step>

      <section
        aria-labelledby="components"
        className="grid gap-8 border-t-2 border-sign-ink pt-8"
      >
        <div className="grid gap-4">
          <h2
            id="components"
            className="text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-extrabold tracking-[-0.03em]"
          >
            What is in version {installedVersion()}
          </h2>
          <p className="max-w-[40rem] text-lg leading-relaxed font-medium text-timetable-grey">
            Each family has a page with every state live, how to use it,
            its props and what the keyboard does.
          </p>
        </div>
        <ul className="grid gap-x-12 md:grid-cols-2">
          {families.map((family) => (
            <li
              key={family.slug}
              className="border-b-2 border-disabled-fill"
            >
              <Link
                href={familyHref(family.slug)}
                className="grid gap-1 rounded-control py-5"
              >
                <span className="text-lg font-extrabold underline decoration-2 underline-offset-4">
                  {componentsOf(family)}
                </span>
                <span className="text-base font-medium text-timetable-grey">
                  {family.detail}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-lg font-medium text-timetable-grey">
          Back to{" "}
          <Link
            href="/"
            className="font-bold text-sign-ink underline decoration-2 underline-offset-4"
          >
            the home page
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
