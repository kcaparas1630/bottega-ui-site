import type { ReactNode } from "react";

export function Code({ children }: { children: ReactNode }) {
  return (
    <code className="font-mono text-[0.9em] text-sign-ink">{children}</code>
  );
}
