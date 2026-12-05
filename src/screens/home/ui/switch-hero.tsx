"use client";

import { useState } from "react";
import { useLoadWhenIdle } from "../model/use-load-when-idle";
import { CheckoutWindow, loadDefaultCheckout } from "./checkout-window";
import { InstallActions } from "./install-actions";
import { LookSwitch } from "./look-switch";

export function SwitchHero({ version }: { version: string }) {
  const [designed, setDesigned] = useState(true);
  const [defaultLoaded, setDefaultLoaded] = useState(false);

  const loadDefault = () =>
    loadDefaultCheckout().then(() => {
      setDefaultLoaded(true);
    });

  const loadDefaultInBackground = () => {
    void loadDefault();
  };

  useLoadWhenIdle(loadDefaultInBackground);

  const flip = (toDesigned: boolean) => {
    if (toDesigned || defaultLoaded) {
      setDesigned(toDesigned);

      return;
    }

    void loadDefault().then(() => {
      setDesigned(false);
    });
  };

  return (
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
              Every component has all of its states designed, its motion built
              in, and its keyboard and accessibility tested in a real browser.
              For React and Tailwind CSS v4.
            </p>
            <div className="hidden lg:block">
              <InstallActions tone="ink" />
            </div>
          </div>
          <LookSwitch
            version={version}
            designed={designed}
            onFlip={flip}
            onInterest={loadDefaultInBackground}
          />
        </div>
      </section>

      <div className="relative px-6 md:px-14 lg:pb-10">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 -top-px h-24 bg-sign-ink md:h-28"
        />
        <CheckoutWindow designed={designed} defaultLoaded={defaultLoaded} />
      </div>

      <div data-reveal-item className="px-6 pt-10 md:px-14 lg:hidden">
        <InstallActions tone="stone" />
      </div>
    </div>
  );
}
