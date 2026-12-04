"use client";

import { useRef } from "react";
import { countUpOnce, loadScrollMotion, useMotion } from "@/shared/motion";

export function ReceiptFigure({ figure }: { figure: number }) {
  const shown = useRef<HTMLSpanElement>(null);

  useMotion(
    loadScrollMotion,
    (motion) => {
      const element = shown.current;

      if (!element) return;

      return countUpOnce(motion, element, element, "clamp(top 85%)");
    },
    figure,
  );

  return (
    <>
      <span ref={shown} aria-hidden="true">
        {figure}
      </span>
      <span className="sr-only">{figure}</span>
    </>
  );
}
