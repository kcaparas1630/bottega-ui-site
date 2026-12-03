"use client";

import { type RefObject, useEffect, useState } from "react";

/**
 * Whether the element has come within `margin` of the viewport. It turns true
 * once and stays true, so whatever it gates loads once and is never torn down.
 */
export function useNear(
  element: RefObject<HTMLElement | null>,
  margin: string,
): boolean {
  const [near, setNear] = useState(false);

  useEffect(() => {
    const watched = element.current;
    if (!watched) return;
    const watcher = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true);
          watcher.disconnect();
        }
      },
      { rootMargin: `${margin} 0px` },
    );
    watcher.observe(watched);
    return () => {
      watcher.disconnect();
    };
  }, [element, margin]);

  return near;
}
