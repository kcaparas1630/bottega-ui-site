"use client";

// PROTOTYPE round 5, throw away. The job on the bench, shared down the
// page so the stations and the collection desk follow the commission the
// visitor picked in the hero.
import { useSyncExternalStore } from "react";

let job = 0;
const listeners = new Set<() => void>();

export function setJob(index: number) {
  job = index;
  listeners.forEach((listener) => {
    listener();
  });
}

export function useJob() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);

      return () => listeners.delete(listener);
    },
    () => job,
    () => 0,
  );
}
