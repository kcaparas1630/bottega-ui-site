"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useNear } from "@/shared/lazy-load";
import type { Composition } from "../model/compositions";

function Waiting({ text }: { text: string }) {
  return <p className="text-base font-bold text-timetable-grey">{text}</p>;
}

const loaded = {
  checkout: dynamic(() => import("./checkout"), {
    loading: () => <Waiting text="Loading the checkout" />,
  }),
  settings: dynamic(() => import("./settings-form"), {
    loading: () => <Waiting text="Loading the settings form" />,
  }),
};

const waitingText = {
  checkout: "The checkout loads as you scroll to it.",
  settings: "The settings form loads as you scroll to it.",
} as const;

export function CompositionSlot({ name }: { name: Composition["name"] }) {
  const slot = useRef<HTMLDivElement>(null);
  const near = useNear(slot, "100%");
  const Loaded = loaded[name];

  return (
    <div ref={slot}>
      {near ? <Loaded /> : <Waiting text={waitingText[name]} />}
    </div>
  );
}
