"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { firstOrder, type Order } from "../model/checkout-order";
import { useLookSwap } from "../model/use-look-swap";
import { DefaultCheckout } from "./default-checkout";

export const loadDesignedCheckout = () => import("./designed-checkout");

const DesignedCheckout = dynamic(loadDesignedCheckout, { ssr: false });

function WindowDots() {
  return (
    <span className="flex gap-2" aria-hidden="true">
      <span className="size-3 rounded-full bg-disabled-fill" />
      <span className="size-3 rounded-full bg-disabled-fill" />
      <span className="size-3 rounded-full bg-disabled-fill" />
    </span>
  );
}

export function CheckoutWindow({
  designed,
  designedLoaded,
}: {
  designed: boolean;
  designedLoaded: boolean;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const [order, setOrder] = useState<Order>(firstOrder);

  useLookSwap(stage, designed ? "designed" : "default");

  return (
    <div
      data-hero-window
      className="relative overflow-hidden rounded-[10px] border-2 border-sign-ink bg-panel-white text-sign-ink"
    >
      <div className="flex h-10 items-center justify-between border-b-2 border-disabled-fill px-4">
        <WindowDots />
        <span className="text-sm font-bold text-timetable-grey">
          {designed
            ? "This checkout, with bottega-ui"
            : "This checkout, with a default kit"}
        </span>
      </div>

      <div ref={stage} className="grid px-6 py-7 md:px-10 md:py-8">
        <div
          data-look="default"
          inert={designed}
          className={`[grid-area:1/1] ${designed ? "invisible" : ""}`}
        >
          <DefaultCheckout order={order} onChange={setOrder} />
        </div>
        {(designed || designedLoaded) && (
          <div
            data-look="designed"
            inert={!designed}
            className={`[grid-area:1/1] ${designed ? "" : "invisible"}`}
          >
            <DesignedCheckout order={order} onChange={setOrder} />
          </div>
        )}
      </div>
    </div>
  );
}
