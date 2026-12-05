"use client";

import { useEffect, useEffectEvent } from "react";
import type { ScrollMotion } from "./load-motion";
import { prefersStillness } from "./prefers-stillness";

type Undo = () => void;

export function useMotion<Motion extends ScrollMotion>(
  load: () => Promise<Motion>,
  play: (motion: Motion) => Undo | undefined,
  playAgainWhen?: unknown,
) {
  const startPlaying = useEffectEvent((motion: Motion) => {
    let undoPlay: Undo | undefined;
    const context = motion.gsap.context(() => {
      undoPlay = play(motion);
    });

    return () => {
      context.revert();
      undoPlay?.();
    };
  });
  const startLoading = useEffectEvent(load);

  useEffect(() => {
    if (prefersStillness()) return;

    let stopped = false;
    let undo: Undo = () => {};

    void startLoading().then((motion) => {
      if (!stopped) undo = startPlaying(motion);
    });

    return () => {
      stopped = true;
      undo();
    };
  }, [playAgainWhen]);
}
