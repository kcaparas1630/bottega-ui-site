"use client";

import { type ComponentProps, useEffect, useRef, useState } from "react";
import { Stamp } from "./stamp";

export function StationStamp(properties: ComponentProps<typeof Stamp>) {
  const slot = useRef<HTMLDivElement>(null);
  const [landed, setLanded] = useState(false);

  useEffect(() => {
    const element = slot.current;

    if (!element) return;

    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        setLanded(true);
        watch.disconnect();
      },
      { rootMargin: "0px 0px -35% 0px" },
    );
    watch.observe(element);

    return () => {
      watch.disconnect();
    };
  }, []);

  return (
    <div
      ref={slot}
      className="station-stamp"
      data-landed={landed ? "" : undefined}
    >
      <Stamp {...properties} />
    </div>
  );
}
