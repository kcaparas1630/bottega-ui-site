"use client";

const stillness = "(prefers-reduced-motion: reduce)";

export function prefersStillness() {
  return window.matchMedia(stillness).matches;
}

export function watchStillness(change: () => void) {
  const query = window.matchMedia(stillness);
  query.addEventListener("change", change);

  return () => {
    query.removeEventListener("change", change);
  };
}
