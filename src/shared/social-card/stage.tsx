import type { ReactNode } from "react";
import { house } from "./house";

export function Stage({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        padding: 72,
        backgroundColor: house.signInk,
        color: house.panelWhite,
        fontFamily: house.font,
      }}
    >
      {children}
    </div>
  );
}

export function Wordmark() {
  return (
    <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.02em" }}>
      bottega-ui
    </div>
  );
}
