"use client";

import { type RefObject, useEffect, useState } from "react";

export function useNear(
  element: RefObject<HTMLElement | null>,
  margin: string,
) {
  const [near, setNear] = useState(false);

  useEffect(() => {
    const watched = element.current;

    if (!watched) return;

    const watcher = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;

        setNear(true);
        watcher.disconnect();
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
