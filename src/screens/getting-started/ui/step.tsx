import type { ReactNode } from "react";

export function Step({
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
      className="grid gap-5 border-t-2 border-sign-ink pt-8 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] xl:gap-16"
    >
      <h2
        id={id}
        className="text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-extrabold tracking-[-0.03em] text-balance"
      >
        {heading}
      </h2>
      <div className="grid min-w-0 content-start gap-5 text-lg leading-relaxed font-medium text-timetable-grey">
        {children}
      </div>
    </section>
  );
}

export function InlineCode({ children }: { children: ReactNode }) {
  return <code className="font-mono text-sign-ink">{children}</code>;
}
