"use client";

import { type RefObject, useEffect } from "react";

const reducedMotion = "(prefers-reduced-motion: reduce)";

/** Reads a duration token such as `--motion-arrive` ("260ms") in seconds. */
function tokenSeconds(name: string, fallback: number) {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  const milliseconds = Number.parseFloat(value);
  return Number.isFinite(milliseconds) ? milliseconds / 1000 : fallback;
}

/**
 * Settles a checkout's pieces in, one after another, when the hero's switch
 * flips to that look: each fades up 8px with the arrive timing, as the
 * product window's content swap does in DESIGN.md. GSAP is fetched only on
 * the first flip, and never under reduced motion, where the look simply
 * appears.
 */
export function useSettleIn(
  checkout: RefObject<HTMLElement | null>,
  afterFlip: boolean,
) {
  useEffect(() => {
    const element = checkout.current;
    if (!afterFlip || !element || window.matchMedia(reducedMotion).matches) {
      return;
    }

    let tween: { kill: () => void } | undefined;
    let cancelled = false;
    void import("gsap").then(({ gsap }) => {
      if (cancelled) return;
      tween = gsap.from(element.querySelectorAll("[data-settle]"), {
        opacity: 0,
        y: 8,
        duration: tokenSeconds("--motion-arrive", 0.26),
        ease: "power3.out",
        stagger: tokenSeconds("--motion-quick", 0.12) / 2,
        clearProps: "opacity,transform",
      });
    });

    return () => {
      cancelled = true;
      tween?.kill();
    };
  }, [checkout, afterFlip]);
}
