import type { ReactNode } from "react";

export function PageSection({
  id,
  heading,
  children,
}: {
  id: string;
  heading: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="grid grid-cols-[minmax(0,1fr)] gap-6 border-t-2 border-sign-ink pt-8"
    >
      <h2
        id={id}
        className="scroll-mt-6 text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-extrabold tracking-[-0.03em] text-balance"
      >
        {heading}
      </h2>
      {children}
    </section>
  );
}
