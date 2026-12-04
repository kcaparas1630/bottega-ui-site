import type { ReactNode } from "react";
import { designedUnlit, Panel } from "./panel";

export function Rule({
  title,
  children,
  proof,
}: {
  title: string;
  children: ReactNode;
  proof?: ReactNode;
}) {
  return (
    <Panel className="border-t-2 border-sign-ink bg-stone-ground lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-center lg:gap-20">
      <div data-enter className="grid gap-5 md:gap-6">
        <h2 className="text-[clamp(2.25rem,6vw,4.75rem)] leading-[0.95] font-extrabold tracking-[-0.04em]">
          {title}
        </h2>
        <p
          data-read={designedUnlit}
          className="max-w-[30ch] text-[clamp(1.625rem,2.6vw,2.125rem)] leading-[1.22] font-bold tracking-[-0.01em]"
        >
          {children}
        </p>
      </div>
      {proof && <div data-enter>{proof}</div>}
    </Panel>
  );
}

export function ProofPanel({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-panel border-2 border-sign-ink bg-panel-white p-4 md:p-7">
      {children}
    </div>
  );
}
