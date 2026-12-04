"use client";

import { Switch } from "bottega-ui";
import dynamic from "next/dynamic";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { loadMotion, prefersStillness } from "../_shared/motion";
import { firstOrder, type Order } from "./checkout-order";
import { CopyCommand } from "@/features/copy-command";
import { DefaultCheckout } from "./default-checkout";
import { GetStartedLink } from "@/shared/ui";

const loadDesignedCheckout = () => import("./designed-checkout");
const DesignedCheckout = dynamic(loadDesignedCheckout, { ssr: false });

function HeroActions({ tone }: { tone: "stone" | "ink" }) {
  return (
    <div className="flex flex-wrap items-center gap-3.5">
      <GetStartedLink />
      <CopyCommand
        command="npm install bottega-ui"
        label="the install command"
        tone={tone}
      />
    </div>
  );
}

export function SwitchHero({ version }: { version: string }) {
  const [designed, setDesigned] = useState(false);
  // The designed checkout mounts, hidden, once its code has loaded, so both
  // looks share one cell and the example never changes height on a flip.
  const [designedLoaded, setDesignedLoaded] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);
  const [order, setOrder] = useState<Order>(firstOrder);
  // A repeated import() is answered from the module cache, so this is cheap.
  const preload = () => {
    void loadDesignedCheckout().then(() => {
      setDesignedLoaded(true);
    });
  };

  useEffect(() => {
    const load = () => {
      void loadDesignedCheckout().then(() => {
        setDesignedLoaded(true);
      });
    };
    // Safari has no requestIdleCallback; a short timer stands in for it.
    if (typeof window.requestIdleCallback !== "function") {
      const later = window.setTimeout(load, 1500);
      return () => {
        window.clearTimeout(later);
      };
    }
    const idle = window.requestIdleCallback(load, { timeout: 4000 });
    return () => {
      window.cancelIdleCallback(idle);
    };
  }, []);

  const flip = (next: boolean) => {
    setDesigned(next);
  };

  // On a flip the outgoing look slides up and away, then the incoming one
  // rises from below, piece by piece. Under reduced motion it simply swaps.
  useLayoutEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const root = stage.current;
    if (!root || prefersStillness()) return;
    const look = (name: string) =>
      root.querySelector<HTMLElement>(`[data-look="${name}"]`);
    const incoming = look(designed ? "designed" : "default");
    const outgoing = look(designed ? "default" : "designed");

    let cancelled = false;
    let timeline:
      { progress: (value: number) => unknown; kill: () => void } | undefined;
    void loadMotion().then(({ gsap }) => {
      if (cancelled) return;
      const swap = gsap.timeline();
      if (outgoing) {
        const leaving = outgoing.querySelectorAll("[data-settle]");
        swap
          .set(outgoing, { visibility: "visible" })
          .to(leaving, {
            y: -32,
            autoAlpha: 0,
            duration: 0.4,
            ease: "power2.in",
            stagger: 0.05,
          })
          .set(outgoing, { clearProps: "visibility" })
          .set(leaving, { clearProps: "transform,opacity,visibility" });
      }
      if (incoming) {
        swap.from(
          incoming.querySelectorAll("[data-settle]"),
          {
            y: 56,
            autoAlpha: 0,
            duration: 1,
            ease: "expo.out",
            stagger: 0.08,
            clearProps: "transform,opacity,visibility",
          },
          outgoing ? "-=0.15" : 0,
        );
      }
      timeline = swap;
    });

    return () => {
      cancelled = true;
      timeline?.progress(1);
      timeline?.kill();
    };
  }, [designed]);

  const word = (on: boolean) =>
    `cursor-pointer transition-colors duration-[600ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none ${on ? "text-panel-white" : "text-panel-white/60 hover:text-panel-white/80"}`;

  return (
    // On desktop the stage and the example fill the first screen below the
    // nav (on tall, narrow screens that would leave bands of empty ink): the claim and switch sit centred on the ink, the example rests at
    // the bottom, and the next section starts just below the fold.
    <div className="lg:flex lg:min-h-[calc(100svh-72px)] lg:flex-col">
      <section
        aria-labelledby="claim"
        className="bg-sign-ink px-6 text-panel-white md:px-14 lg:flex lg:flex-1 lg:flex-col lg:justify-center"
      >
        <div
          data-hero-copy
          className="grid w-full gap-x-12 gap-y-6 pt-6 pb-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-y-7 lg:pt-10 lg:pb-10"
        >
          <h1
            id="claim"
            className="text-[clamp(3.5rem,7.4vw,6rem)] leading-[0.88] font-extrabold tracking-[-0.04em] text-balance lg:col-span-2"
          >
            We draw the line.
          </h1>
          <div className="grid max-w-[40rem] content-start gap-4 lg:gap-6">
            <p className="text-[clamp(1.375rem,2.2vw,1.875rem)] leading-tight font-bold tracking-[-0.015em] text-panel-white/70">
              Between default and designed.
            </p>
            <p className="max-w-[33rem] text-lg leading-relaxed font-medium text-panel-white/70">
              React components for Tailwind CSS v4, designed to the last state,
              with motion built in and accessibility proven by tests.
            </p>
            <div className="hidden lg:block">
              <HeroActions tone="ink" />
            </div>
          </div>
          <div
            className="relative grid justify-items-start gap-3 [--sw:11rem] lg:gap-5 lg:w-(--sw) lg:self-center lg:[--sw:clamp(14rem,26vw,24rem)]"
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
                  "hero-thumb size-[calc(var(--sw)*0.44)] data-checked:translate-x-[calc(var(--sw)*0.48)]",
              }}
            />
            <p className="pointer-events-none absolute top-2 left-[calc(var(--sw)+1rem)] rotate-[9deg] rounded-panel border-[3px] border-sign-ink bg-panel-white px-3 py-2 text-lg leading-none font-extrabold tracking-[-0.01em] text-sign-ink shadow-[0_0_0_3px_var(--color-panel-white)] lg:-top-20 lg:right-0 lg:left-auto lg:px-4 lg:py-2.5 lg:text-xl">
              v{version}
              <span className="mt-1 block text-sm font-bold text-timetable-grey lg:text-[15px]">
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
                className={`${word(designed)} ${designed ? "" : "underline decoration-line-yellow decoration-[3px] underline-offset-[6px]"}`}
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

      <div className="relative px-6 md:px-14 lg:pb-10">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 -top-px h-24 bg-sign-ink md:h-28"
        />
        <div
          data-hero-window
          className="relative overflow-hidden rounded-[10px] border-2 border-sign-ink bg-panel-white text-sign-ink"
        >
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
          <div ref={stage} className="grid px-6 py-7 md:px-10 md:py-8">
            <div
              data-look="default"
              inert={designed}
              className={`[grid-area:1/1] ${designed ? "invisible" : ""}`}
            >
              <DefaultCheckout order={order} onChange={setOrder} />
            </div>
            {(designed || designedLoaded) && (
              <div
                data-look="designed"
                inert={!designed}
                className={`[grid-area:1/1] ${designed ? "" : "invisible"}`}
              >
                <DesignedCheckout order={order} onChange={setOrder} />
              </div>
            )}
          </div>
        </div>
      </div>

      <div data-reveal-item className="px-6 pt-10 md:px-14 lg:hidden">
        <HeroActions tone="stone" />
      </div>
    </div>
  );
}
