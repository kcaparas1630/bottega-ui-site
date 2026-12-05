"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { firstOrder, type Order } from "../model/checkout-order";
import { useLookSwap } from "../model/use-look-swap";
import { DesignedCheckout } from "./designed-checkout";
import { ProductWindow } from "./product-window";

export const loadDefaultCheckout = () => import("./default-checkout");

const DefaultCheckout = dynamic(loadDefaultCheckout, { ssr: false });

export function CheckoutWindow({
  designed,
  defaultLoaded,
}: {
  designed: boolean;
  defaultLoaded: boolean;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const [order, setOrder] = useState<Order>(firstOrder);

  useLookSwap(stage, designed ? "designed" : "default");

  return (
    <ProductWindow
      data-hero-window
      className="relative"
      caption={
        designed
          ? "This checkout, with bottega-ui"
          : "This checkout, with a default kit"
      }
    >
      <div ref={stage} className="grid px-6 py-7 md:px-10 md:py-8">
        <div
          data-look="designed"
          inert={!designed}
          className={`[grid-area:1/1] ${designed ? "" : "invisible"}`}
        >
          <DesignedCheckout order={order} onChange={setOrder} />
        </div>
        {(!designed || defaultLoaded) && (
          <div
            data-look="default"
            inert={designed}
            className={`[grid-area:1/1] ${designed ? "invisible" : ""}`}
          >
            <DefaultCheckout order={order} onChange={setOrder} />
          </div>
        )}
      </div>
    </ProductWindow>
  );
}
