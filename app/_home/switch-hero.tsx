"use client";

import { Switch } from "bottega-ui";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { firstOrder, type Order } from "./checkout-order";
import { CopyCommand } from "./copy-command";
import { DefaultCheckout } from "./default-checkout";
import { StartBuilding } from "./start-building";

const loadDesignedCheckout = () => import("./designed-checkout");
const DesignedCheckout = dynamic(loadDesignedCheckout, { ssr: false });

function HeroDetails({
  tone,
  className,
}: {
  tone: "stone" | "ink";
  className: string;
}) {
  return (
    <div className={`content-start gap-6 ${className}`}>
      <p
        className={`max-w-[33rem] text-lg leading-relaxed font-medium ${tone === "ink" ? "text-panel-white/70" : "text-timetable-grey"}`}
      >
        React components for Tailwind CSS v4, designed to the last state, with
        motion built in and accessibility proven by tests.
      </p>
      <div className="flex flex-wrap items-center gap-3.5">
        <StartBuilding />
        <CopyCommand
          command="npm install bottega-ui"
          label="the install command"
          tone={tone}
        />
      </div>
    </div>
  );
}

export function SwitchHero() {
  const [designed, setDesigned] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [order, setOrder] = useState<Order>(firstOrder);
  const preloaded = useRef(false);

  const preload = () => {
    if (preloaded.current) return;
    preloaded.current = true;
    void loadDesignedCheckout();
  };

  useEffect(() => {
    const idle = window.requestIdleCallback?.(
      () => {
        void loadDesignedCheckout();
      },
      { timeout: 4000 },
    );
    return () => {
      if (idle !== undefined) window.cancelIdleCallback(idle);
    };
  }, []);

  const flip = (next: boolean) => {
    setFlipped(true);
    setDesigned(next);
  };

  const word = (on: boolean) =>
    `cursor-pointer transition-colors duration-(--motion-quick) ${on ? "text-panel-white" : "text-panel-white/35 hover:text-panel-white/60"}`;

  return (
    <>
      <section
        aria-labelledby="claim"
        className="bg-sign-ink px-6 text-panel-white md:px-14"
      >
        <div className="grid gap-x-12 gap-y-8 pt-9 pb-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-y-7 lg:pt-10">
          <h1
            id="claim"
            className="text-[clamp(3.5rem,7.4vw,6rem)] leading-[0.88] font-extrabold tracking-[-0.04em] text-balance lg:col-span-2"
          >
            We draw the line.
          </h1>
          <div className="grid max-w-[40rem] content-start gap-6">
            <p className="text-[clamp(1.375rem,2.2vw,1.875rem)] leading-tight font-bold tracking-[-0.015em] text-panel-white/70">
              Between default and designed.
            </p>
            <HeroDetails tone="ink" className="hidden lg:grid" />
          </div>
          <div
            className="relative grid justify-items-start gap-5 [--sw:min(calc(100vw-3rem),15rem)] lg:w-(--sw) lg:self-center lg:[--sw:clamp(14rem,24vw,22rem)]"
            onPointerEnter={preload}
            onFocus={preload}
          >
            <Switch
              label="Show the checkout designed with bottega-ui"
              checked={designed}
              onCheckedChange={flip}
              classNames={{
                labelText: "sr-only",
                label: "min-h-0 py-0",
                line: "h-[calc(var(--sw)*0.52)] w-(--sw) border-0 bg-ahead-grey p-[calc(var(--sw)*0.04)] not-data-disabled:data-checked:bg-line-yellow focus-visible:shadow-[0_0_0_4px_var(--color-sign-ink),0_0_0_8px_var(--color-panel-white)]",
                thumb:
                  "size-[calc(var(--sw)*0.44)] data-checked:translate-x-[calc(var(--sw)*0.48)]",
              }}
            />
            <p className="pointer-events-none absolute -top-4 left-[calc(var(--sw)-4.5rem)] rotate-[9deg] rounded-panel border-[3px] border-sign-ink bg-panel-white px-3.5 py-2 text-lg leading-none font-extrabold tracking-[-0.01em] text-sign-ink shadow-[0_0_0_3px_var(--color-panel-white)] lg:-top-10 lg:right-0 lg:left-auto lg:px-4 lg:py-2.5 lg:text-[22px]">
              v0.1.0
              <span className="mt-1 block text-[13px] font-bold text-timetable-grey lg:text-[15px]">
                now on npm
              </span>
            </p>
            <p
              className="flex flex-wrap items-baseline gap-x-5 gap-y-1 text-2xl font-extrabold tracking-[-0.01em]"
              aria-hidden="true"
            >
              <span
                className={word(!designed)}
                onClick={() => {
                  flip(false);
                }}
              >
                Default
              </span>
              <span
                className={word(designed)}
                onClick={() => {
                  flip(true);
                }}
              >
                Designed
              </span>
              <span className="basis-full text-[15px] font-bold tracking-normal text-panel-white/70">
                Flip it. The checkout below changes with you.
              </span>
            </p>
          </div>
        </div>
      </section>

      <div className="relative px-6 md:px-14">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1/2 bg-sign-ink"
        />
        <div className="relative overflow-hidden rounded-[10px] border-2 border-sign-ink bg-panel-white text-sign-ink">
          <div className="flex h-10 items-center justify-between border-b-2 border-disabled-fill px-4">
            <span className="flex gap-2" aria-hidden="true">
              <span className="size-3 rounded-full bg-disabled-fill" />
              <span className="size-3 rounded-full bg-disabled-fill" />
              <span className="size-3 rounded-full bg-disabled-fill" />
            </span>
            <span className="text-sm font-bold text-timetable-grey">
              {designed
                ? "This checkout, with bottega-ui"
                : "This checkout, with a default kit"}
            </span>
          </div>
          <div className="px-6 py-7 md:px-10 md:py-8">
            {designed ? (
              <DesignedCheckout
                order={order}
                onChange={setOrder}
                flipped={flipped}
              />
            ) : (
              <DefaultCheckout
                order={order}
                onChange={setOrder}
                flipped={flipped}
              />
            )}
          </div>
        </div>
      </div>

      <HeroDetails tone="stone" className="grid px-6 pt-10 md:px-14 lg:hidden" />
    </>
  );
}
