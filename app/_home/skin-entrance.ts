"use client";

import { type RefObject, useEffect } from "react";

const reducedMotion = "(prefers-reduced-motion: reduce)";

/**
 * Settles a checkout skin's pieces in, one after another, when the hero's
 * switch flips to it. GSAP is fetched only on the first flip, and never under
 * reduced motion, where the skin simply appears.
 */
export function useSkinEntrance(
  skin: RefObject<HTMLElement | null>,
  flipped: boolean,
) {
  useEffect(() => {
    const element = skin.current;
    if (!flipped || !element || window.matchMedia(reducedMotion).matches) {
      return;
    }

    let tween: { kill: () => void } | undefined;
    let cancelled = false;
    void import("gsap").then(({ gsap }) => {
      if (cancelled) return;
      tween = gsap.from(element.querySelectorAll("[data-settle]"), {
        opacity: 0,
        y: 14,
        duration: 0.55,
        ease: "expo.out",
        stagger: 0.07,
        clearProps: "opacity,transform",
      });
    });

    return () => {
      cancelled = true;
      tween?.kill();
    };
  }, [skin, flipped]);
}
