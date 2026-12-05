"use client";

import { useEffect, useRef, useState } from "react";

const copiedShowsFor = 2000;

export type CopyState = "idle" | "copied" | "blocked";

export function useCopy() {
  const [state, setState] = useState<CopyState>("idle");
  const backToIdle = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      window.clearTimeout(backToIdle.current);
    },
    [],
  );

  const copy = (text: string) => {
    window.clearTimeout(backToIdle.current);
    navigator.clipboard.writeText(text).then(
      () => {
        setState("copied");
        backToIdle.current = window.setTimeout(() => {
          setState("idle");
        }, copiedShowsFor);
      },
      () => {
        setState("blocked");
      },
    );
  };

  return [state, copy] as const;
}
