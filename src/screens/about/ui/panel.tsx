import { Outfit } from "next/font/google";
import type { ReactNode } from "react";

const outfit = Outfit({ subsets: ["latin"], display: "swap" });

export const defaultFace = outfit.className;

export const defaultUnlit = "#80808a";

export const designedUnlit = "#85857d";

export function Panel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section data-panel>
      <div
        className={`sticky top-0 grid min-h-lvh content-center gap-8 px-6 py-12 md:gap-10 md:px-14 md:py-16 ${className}`}
      >
        {children}
      </div>
    </section>
  );
}

export function DefaultPanel({ children }: { children: ReactNode }) {
  return <Panel className="default-panel">{children}</Panel>;
}

export function DefaultLine({ children }: { children: ReactNode }) {
  return (
    <p
      data-enter
      data-read={defaultUnlit}
      className="mx-auto max-w-[24ch] text-center text-[clamp(1.75rem,4.4vw,3.25rem)] leading-[1.2] font-semibold tracking-[-0.025em] text-[#18181b] md:max-w-[26ch]"
    >
      {children}
    </p>
  );
}
