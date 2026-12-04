import type { Metadata } from "next";
import { CopyCommand } from "@/features/copy-command";
import { CodeBlock } from "@/shared/ui";
import { DocumentationPager } from "@/widgets/documentation-page";
import { overrides, stylesheet, usage } from "../model/examples";
import { FamilyIndex } from "./family-index";
import { InlineCode, Step } from "./step";

export const gettingStartedMetadata: Metadata = {
  title: "Getting started · bottega-ui",
  description:
    "Install bottega-ui, add its stylesheet, use a component, and upgrade it.",
};

export function GettingStartedScreen() {
  return (
    <div className="grid max-w-6xl gap-16">
      <header className="grid max-w-[46rem] gap-6">
        <h1 className="text-[clamp(3rem,7vw,5.5rem)] leading-[0.9] font-extrabold tracking-[-0.04em]">
          Getting started
        </h1>
        <p className="text-xl leading-relaxed font-medium text-timetable-grey">
          bottega-ui needs React 19 or later and Tailwind CSS v4. It takes three
          steps to install, and one command to upgrade.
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
          In the Next.js App Router, use the components from a file that starts
          with <InlineCode>&quot;use client&quot;</InlineCode>, since they
          respond to the keyboard and the pointer.
        </p>
        <CodeBlock code={usage} label="Using a component" />
      </Step>

      <Step id="change" heading="Change how one looks.">
        <p>
          Classes you pass in <InlineCode>className</InlineCode> win over the
          package&apos;s own. Components made of several parts take{" "}
          <InlineCode>classNames</InlineCode>, with one entry for each part.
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

      <FamilyIndex />

      <DocumentationPager href="/docs" />
    </div>
  );
}
