"use client";

import { useSyncExternalStore } from "react";

let current = 0;
const listeners = new Set<() => void>();

export function setJob(index: number) {
  current = index;

  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function useJob() {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => 0,
  );
}
