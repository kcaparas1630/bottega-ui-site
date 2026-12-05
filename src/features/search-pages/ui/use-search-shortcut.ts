"use client";

import { useEffect, useEffectEvent } from "react";

function isSearchShortcut(event: KeyboardEvent) {
  return event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey);
}

export function useSearchShortcut(toggleSearch: () => void) {
  const onShortcut = useEffectEvent(toggleSearch);

  useEffect(() => {
    const listen = (event: KeyboardEvent) => {
      if (!isSearchShortcut(event)) return;

      event.preventDefault();
      onShortcut();
    };

    window.addEventListener("keydown", listen);

    return () => {
      window.removeEventListener("keydown", listen);
    };
  }, []);
}
