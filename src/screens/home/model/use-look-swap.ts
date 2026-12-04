"use client";

import { type RefObject, useLayoutEffect, useRef } from "react";
import {
  loadScrollMotion,
  prefersStillness,
  type ScrollMotion,
} from "@/shared/motion";

type Look = "default" | "designed";

function sendAway({ gsap }: ScrollMotion, look: HTMLElement) {
  const leaving = look.querySelectorAll("[data-settle]");

  return gsap
    .timeline()
    .set(look, { visibility: "visible" })
    .to(leaving, {
      y: -32,
      autoAlpha: 0,
      duration: 0.4,
      ease: "power2.in",
      stagger: 0.05,
    })
    .set(look, { clearProps: "visibility" })
    .set(leaving, { clearProps: "transform,opacity,visibility" });
}

function bringIn({ gsap }: ScrollMotion, look: HTMLElement) {
  return gsap.from(look.querySelectorAll("[data-settle]"), {
    y: 56,
    autoAlpha: 0,
    duration: 1,
    ease: "expo.out",
    stagger: 0.08,
    clearProps: "transform,opacity,visibility",
  });
}

function swapLooks(motion: ScrollMotion, stage: HTMLElement, shown: Look) {
  const lookCalled = (name: Look) =>
    stage.querySelector<HTMLElement>(`[data-look="${name}"]`);
  const outgoing = lookCalled(shown === "designed" ? "default" : "designed");
  const incoming = lookCalled(shown);
  const swap = motion.gsap.timeline();

  if (outgoing) swap.add(sendAway(motion, outgoing));

  if (incoming) swap.add(bringIn(motion, incoming), outgoing ? "-=0.15" : 0);

  return swap;
}

export function useLookSwap(stage: RefObject<HTMLElement | null>, shown: Look) {
  const firstLook = useRef(true);

  useLayoutEffect(() => {
    if (firstLook.current) {
      firstLook.current = false;

      return;
    }

    const element = stage.current;

    if (!element || prefersStillness()) return;

    let stopped = false;
    let swap: ReturnType<typeof swapLooks> | undefined;

    void loadScrollMotion().then((motion) => {
      if (!stopped) swap = swapLooks(motion, element, shown);
    });

    return () => {
      stopped = true;
      swap?.progress(1);
      swap?.kill();
    };
  }, [stage, shown]);
}
