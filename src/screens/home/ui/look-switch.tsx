"use client";

import { Switch } from "bottega-ui";
import "./hero-thumb.css";

function wordClass(chosen: boolean) {
  return `cursor-pointer transition-colors duration-[600ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none ${chosen ? "text-panel-white" : "text-panel-white/60 hover:text-panel-white/80"}`;
}

function VersionSticker({ version }: { version: string }) {
  return (
    <p className="pointer-events-none absolute top-2 left-[calc(var(--sw)+1rem)] rotate-[9deg] rounded-panel border-[3px] border-sign-ink bg-panel-white px-3 py-2 text-lg leading-none font-extrabold tracking-[-0.01em] text-sign-ink shadow-[0_0_0_3px_var(--color-panel-white)] lg:-top-20 lg:right-0 lg:left-auto lg:px-4 lg:py-2.5 lg:text-xl">
      v{version}
      <span className="mt-1 block text-sm font-bold text-timetable-grey lg:text-[15px]">
        now on npm
      </span>
    </p>
  );
}

export function LookSwitch({
  version,
  designed,
  onFlip,
  onInterest,
}: {
  version: string;
  designed: boolean;
  onFlip: (designed: boolean) => void;
  onInterest: () => void;
}) {
  return (
    <div
      className="relative grid justify-items-start gap-3 [--sw:11rem] lg:gap-5 lg:w-(--sw) lg:self-center lg:[--sw:clamp(14rem,26vw,24rem)]"
      onPointerEnter={onInterest}
      onFocus={onInterest}
    >
      <Switch
        label="Show the checkout designed with bottega-ui"
        checked={designed}
        onCheckedChange={onFlip}
        classNames={{
          labelText: "sr-only",
          label: "min-h-0 py-0",
          line: "h-[calc(var(--sw)*0.52)] w-(--sw) border-0 bg-ahead-grey p-[calc(var(--sw)*0.04)] not-data-disabled:data-checked:bg-line-yellow focus-visible:shadow-[0_0_0_4px_var(--color-sign-ink),0_0_0_8px_var(--color-panel-white)]",
          thumb:
            "hero-thumb size-[calc(var(--sw)*0.44)] data-checked:translate-x-[calc(var(--sw)*0.48)]",
        }}
      />
      <VersionSticker version={version} />
      <p
        className="flex flex-wrap items-baseline gap-x-5 gap-y-1 text-2xl font-extrabold tracking-[-0.01em]"
        aria-hidden="true"
      >
        <span
          className={wordClass(!designed)}
          onClick={() => {
            onFlip(false);
          }}
        >
          Default
        </span>
        <span
          className={`${wordClass(designed)} ${designed ? "" : "underline decoration-line-yellow decoration-[3px] underline-offset-[6px]"}`}
          onClick={() => {
            onFlip(true);
          }}
        >
          Designed
        </span>
        <span className="basis-full text-[15px] font-bold tracking-normal text-panel-white/70">
          Switch to Default to see the same checkout with a default kit.
        </span>
      </p>
    </div>
  );
}
