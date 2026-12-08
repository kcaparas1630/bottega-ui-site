"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useNear } from "@/shared/lazy-load";

const loadDemos = () => import("./live-demos");

const demos = {
  states: dynamic(() => loadDemos().then((demo) => demo.StatesDemo), {
    ssr: false,
  }),
  motion: dynamic(() => loadDemos().then((demo) => demo.MotionDemo), {
    ssr: false,
  }),
  keyboard: dynamic(() => loadDemos().then((demo) => demo.KeyboardDemo), {
    ssr: false,
  }),
  autoMotion: dynamic(() => loadDemos().then((demo) => demo.AutoMotionDemo), {
    ssr: false,
  }),
  keys: dynamic(() => loadDemos().then((demo) => demo.KeysDemo), {
    ssr: false,
  }),
  error: dynamic(() => loadDemos().then((demo) => demo.ErrorDemo), {
    ssr: false,
  }),
  stateNames: dynamic(() => loadDemos().then((demo) => demo.StateNamesDemo), {
    ssr: false,
  }),
  grammar: dynamic(() => loadDemos().then((demo) => demo.GrammarDemo), {
    ssr: false,
  }),
  forward: dynamic(() => loadDemos().then((demo) => demo.ForwardDemo), {
    ssr: false,
  }),
};

export function LiveDemo({
  name,
  className,
}: {
  name: keyof typeof demos;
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
