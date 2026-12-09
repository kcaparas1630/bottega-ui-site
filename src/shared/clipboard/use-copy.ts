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

  const settle = (writing: Promise<void>) => {
    window.clearTimeout(backToIdle.current);
    writing.then(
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

  const copy = (text: string) => {
    settle(navigator.clipboard.writeText(text));
  };

  const copyWhenLoaded = (text: Promise<string>) => {
    settle(
      "ClipboardItem" in window
        ? navigator.clipboard.write([
            new ClipboardItem({
              "text/plain": text.then(
                (loaded) => new Blob([loaded], { type: "text/plain" }),
              ),
            }),
          ])
        : text.then((loaded) => navigator.clipboard.writeText(loaded)),
    );
  };

  return [state, copy, copyWhenLoaded] as const;
}
