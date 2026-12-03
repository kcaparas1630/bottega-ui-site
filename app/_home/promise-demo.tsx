"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useNear } from "../_shared/use-near";

const demos = {
  states: dynamic(() => import("./promise-demos").then((m) => m.StatesDemo), {
    ssr: false,
  }),
  motion: dynamic(() => import("./promise-demos").then((m) => m.MotionDemo), {
    ssr: false,
  }),
  forward: dynamic(
    () => import("./promise-demos").then((m) => m.ForwardDemo),
    { ssr: false },
  ),
};

export type PromiseDemoName = keyof typeof demos;

/**
 * Holds a promise's live demo at its final size, and fetches and renders it
 * only when the visitor scrolls near, so the first load carries none of it.
 */
export function PromiseDemo({
  name,
  className,
}: {
  name: PromiseDemoName;
  className: string;
}) {
  const slot = useRef<HTMLDivElement>(null);
  const near = useNear(slot, "600px");

  const Demo = demos[name];

  return (
    <div ref={slot} className={className}>
      {near && <Demo />}
    </div>
  );
}
