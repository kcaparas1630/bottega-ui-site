import type { ReactNode } from "react";
import { stateId } from "./state-id";

export function Specimens({ children }: { children: ReactNode }) {
  return <ul className="grid border-b-2 border-disabled-fill">{children}</ul>;
}

export function Specimen({
  name,
  note,
  width = "narrow",
  level = 3,
  children,
}: {
  name: string;
  note?: ReactNode;
  width?: "narrow" | "wide";
  level?: 3 | 4;
  children: ReactNode;
}) {
  const Heading = level === 4 ? "h4" : "h3";

  return (
    <li className="grid grid-cols-[minmax(0,1fr)] gap-5 border-t-2 border-disabled-fill py-8">
      <div className="grid max-w-[62ch] gap-1">
        <Heading
          id={stateId(name)}
          data-state-heading
          className="scroll-mt-6 text-xl leading-tight font-extrabold"
        >
          {name}
        </Heading>
        {note && (
          <p className="text-base leading-relaxed font-medium text-timetable-grey">
            {note}
          </p>
        )}
      </div>
      <div className={width === "wide" ? "max-w-[46rem]" : "max-w-80"}>
        {children}
      </div>
    </li>
  );
}

export function ComponentStates({ component }: { component: string }) {
  return (
    <h3
      id={`states-${component.toLowerCase()}`}
      data-component
      className="scroll-mt-6 text-2xl leading-tight font-extrabold"
    >
      {component}
    </h3>
  );
}
