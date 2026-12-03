"use client";

import { useEffect, useState } from "react";

/** A pretend piece of work for a demo: busy from `start()` until `ms` later. */
export function useBusy(ms: number): [boolean, () => void] {
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!busy) return;
    const done = window.setTimeout(() => {
      setBusy(false);
    }, ms);
    return () => {
      window.clearTimeout(done);
    };
  }, [busy, ms]);

  return [
    busy,
    () => {
      setBusy(true);
    },
  ];
}
