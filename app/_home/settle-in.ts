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
 * flips to that look: after a short pause each fades up 16px, slower than
 * the arrive timing so the change can be followed. GSAP is fetched only on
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
        y: 16,
        delay: 0.18,
        duration: tokenSeconds("--motion-arrive", 0.26) * 2.6,
        ease: "power3.out",
        stagger: tokenSeconds("--motion-quick", 0.12),
        clearProps: "opacity,transform",
      });
    });

    return () => {
      cancelled = true;
      tween?.kill();
    };
  }, [checkout, afterFlip]);
}
