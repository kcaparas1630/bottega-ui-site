"use client";

import { useEffect, useEffectEvent } from "react";

const safariWait = 1500;
const idleWaitAtMost = 4000;

export function useLoadWhenIdle(load: () => void) {
  const loadNow = useEffectEvent(load);

  useEffect(() => {
    if (typeof window.requestIdleCallback !== "function") {
      const later = window.setTimeout(loadNow, safariWait);

      return () => {
        window.clearTimeout(later);
      };
    }

    const idle = window.requestIdleCallback(loadNow, {
      timeout: idleWaitAtMost,
    });

    return () => {
      window.cancelIdleCallback(idle);
    };
  }, []);
}
