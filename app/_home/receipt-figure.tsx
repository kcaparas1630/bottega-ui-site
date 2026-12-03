"use client";

import { useEffect } from "react";
import { useNear } from "../_shared/use-near";

/**
 * A receipt's number. The page is served with the real figure; when it comes
 * into view GSAP counts up to it once. It never moves under reduced motion or
 * on touch screens, where PRODUCT.md keeps scroll-driven motion off.
 */
export function ReceiptFigure({ figure }: { figure: number }) {
  const [shown, inView] = useNear<HTMLSpanElement>("0px");

  useEffect(() => {
    const element = shown.current;
    if (
      !inView ||
      !element ||
      figure === 0 ||
      window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)")
        .matches
    ) {
      return;
    }

    let tween: { kill: () => void } | undefined;
    let cancelled = false;
    void import("gsap").then(({ gsap }) => {
      if (cancelled) return;
      const count = { value: 0 };
      tween = gsap.to(count, {
        value: figure,
        duration: 1.1,
        ease: "expo.out",
        onUpdate: () => {
          element.textContent = String(Math.round(count.value));
        },
      });
    });

    return () => {
      cancelled = true;
      tween?.kill();
      element.textContent = String(figure);
    };
  }, [inView, figure, shown]);

  return (
    <>
      <span ref={shown} aria-hidden="true">
        {figure}
      </span>
      <span className="sr-only">{figure}</span>
    </>
  );
}
