"use client";

import { useEffect, useRef, useState } from "react";

export type CopyState = "idle" | "copied" | "blocked";

/**
 * Copies text to the clipboard and reports how it went. "copied" falls back
 * to "idle" after two seconds; a later copy starts the count again.
 */
export function useCopy(): [CopyState, (text: string) => void] {
  const [state, setState] = useState<CopyState>("idle");
  const reset = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      window.clearTimeout(reset.current);
    },
    [],
  );

  return [
    state,
    (text) => {
      window.clearTimeout(reset.current);
      navigator.clipboard.writeText(text).then(
        () => {
          setState("copied");
          reset.current = window.setTimeout(() => {
            setState("idle");
          }, 2000);
        },
        () => {
          setState("blocked");
        },
      );
    },
  ];
}
