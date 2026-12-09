"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { prefersStillness } from "@/shared/motion";
import { holdBefore, nextInShow } from "./commission-show";
import { setJob } from "./job";

const showsWhileAbove = 320;

export type Present = (index: number, apply: () => void) => void;

const stillness = "(prefers-reduced-motion: reduce)";

function watchStillness(change: () => void) {
  const query = window.matchMedia(stillness);
  query.addEventListener("change", change);

  return () => {
    query.removeEventListener("change", change);
  };
}

function inView() {
  return window.scrollY < showsWhileAbove;
}

export function useCommissionShow(count: number, present: Present) {
  const [at, setAt] = useState(0);
  const still = useSyncExternalStore(
    watchStillness,
    prefersStillness,
    () => true,
  );
  const [choice, setChoice] = useState<"auto" | "playing" | "paused">("auto");
  const playing = choice === "auto" ? !still : choice === "playing";
  const setPlaying = (next: boolean) => {
    setChoice(next ? "playing" : "paused");
  };

  const [resting, setResting] = useState(false);
  const [started, setStarted] = useState(false);
  const hold = holdBefore(started);

  const show = (index: number) => {
    present(index, () => {
      setAt(index);
    });
  };

  useEffect(() => {
    setJob(at);
  }, [at]);

  useEffect(() => {
    if (!playing || resting) return;

    const timer = window.setTimeout(() => {
      if (!inView()) {
        setResting(true);

        return;
      }

      const next = nextInShow(at, count);
      setStarted(true);
      show(next.at);

      if (next.finished) setPlaying(false);
    }, hold);

    return () => {
      window.clearTimeout(timer);
    };
  });

  useEffect(() => {
    const wake = () => {
      if (inView()) setResting(false);
    };

    window.addEventListener("scroll", wake, { passive: true });

    return () => {
      window.removeEventListener("scroll", wake);
    };
  }, []);

  return {
    at,
    playing,
    choose: (index: number) => {
      setPlaying(false);
      show(index);
    },
    stop: () => {
      setPlaying(false);
    },
    toggle: () => {
      setStarted(true);
      setPlaying(!playing);
    },
    rest: setResting,
  };
}
