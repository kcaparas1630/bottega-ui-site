import Link from "next/link";
import type { ReactNode } from "react";

export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="grid max-w-[58ch] gap-4 text-lg leading-relaxed font-medium text-timetable-grey">
      {children}
    </div>
  );
}

export function Code({ children }: { children: ReactNode }) {
  return (
    <code className="font-mono text-[0.9em] text-sign-ink">{children}</code>
  );
}

export function TryIt({ children }: { children: ReactNode }) {
  return (
    <p className="max-w-[62ch] text-lg leading-relaxed font-bold text-sign-ink">
      {children}
    </p>
  );
}

export function GoesInsideAField() {
  return (
    <p>
      It goes inside a{" "}
      <Link
        href="/docs/field"
        className="font-bold text-sign-ink underline decoration-2 underline-offset-4"
      >
        Field
      </Link>
      , which gives it its label, help and error.
    </p>
  );
}
