"use client";

import { useEffect, useEffectEvent, useState } from "react";

export type WorkProgress = "waiting" | "working" | "finished";

export function usePretendWork(milliseconds: number, onFinish?: () => void) {
  const [progress, setProgress] = useState<WorkProgress>("waiting");
  const finish = useEffectEvent(() => {
    setProgress("finished");
    onFinish?.();
  });

  useEffect(() => {
    if (progress !== "working") return;

    const finished = window.setTimeout(finish, milliseconds);

    return () => {
      window.clearTimeout(finished);
    };
  }, [progress, milliseconds]);

  const start = () => {
    setProgress("working");
  };

  const reset = () => {
    if (progress !== "working") setProgress("waiting");
  };

  return { progress, working: progress === "working", start, reset };
}
