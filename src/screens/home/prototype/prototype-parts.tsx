// PROTOTYPE, throw away. Small pieces the three variants share; each
// variant owns its own layout.
import Link from "next/link";
import type { ReactNode } from "react";
import { CopyCommand } from "@/features/copy-command";
import { limits } from "@/shared/package-facts";
import { CodeBlock } from "@/shared/ui";
import { InstallActions } from "../ui/install-actions";
import { LiveDemo } from "../ui/live-demo";
import { extraLimit, startSteps } from "./prototype-content";

export const allLimits = [...limits, extraLimit];

export function StopHeading({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={`text-[clamp(2.25rem,5vw,3.75rem)] leading-[0.92] font-extrabold tracking-[-0.04em] text-balance ${className}`}
    >
      {children}
    </h2>
  );
}

export function StopBody({ lines }: { lines: readonly string[] }) {
  return (
    <div className="grid max-w-[34rem] gap-3 text-lg leading-relaxed font-medium">
      {lines.map((line, index) => (
        <p key={line} className={index === lines.length - 1 ? "font-bold" : ""}>
          {line}
        </p>
      ))}
    </div>
  );
}

export function DemoPanel({
  demo,
  className = "",
}: {
  demo: "states" | "motion" | "keyboard";
  className?: string;
}) {
  return (
    <div
      className={`rounded-panel border-2 border-sign-ink bg-panel-white p-6 text-sign-ink md:p-8 ${className}`}
    >
      <LiveDemo
        name={demo}
        className={
          demo === "states"
            ? "min-h-[15rem]"
            : demo === "motion"
              ? "min-h-[8rem]"
              : "min-h-[6.5rem]"
        }
      />
    </div>
  );
}

export function StartSteps({ tone }: { tone: "stone" | "ink" }) {
  return (
    <ol className="grid gap-8">
      {startSteps.map((step, index) => (
        <li key={step.heading} className="grid gap-3">
          <h3 className="text-xl leading-tight font-extrabold">
            {String(index + 1)}. {step.heading}
          </h3>
          {"command" in step ? (
            <CopyCommand
              command={step.command}
              label={step.heading}
              tone={tone}
            />
          ) : (
            <CodeBlock code={step.code} label={step.heading} />
          )}
        </li>
      ))}
    </ol>
  );
}

export function CloseActions() {
  return (
    <div className="grid gap-6">
      <InstallActions tone="ink" />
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
  );
}
