"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useNear } from "../_shared/use-near";

function Waiting({ text }: { text: string }) {
  return (
    <p className="text-base font-bold text-timetable-grey">{text}</p>
  );
}

const compositions = {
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

/** Loads a composition's code only once it comes within a screen of the viewport. */
export function CompositionSlot({
  name,
}: {
  name: keyof typeof compositions;
}) {
  const slot = useRef<HTMLDivElement>(null);
  const near = useNear(slot, "100%");

  const Composition = compositions[name];

  return (
    <div ref={slot}>
      {near ? <Composition /> : <Waiting text={waitingText[name]} />}
    </div>
  );
}
