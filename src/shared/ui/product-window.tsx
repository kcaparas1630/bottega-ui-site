import type { ComponentProps, ReactNode } from "react";

function WindowDots() {
  return (
    <span className="flex gap-2" aria-hidden="true">
      <span className="size-3 rounded-full bg-disabled-fill" />
      <span className="size-3 rounded-full bg-disabled-fill" />
      <span className="size-3 rounded-full bg-disabled-fill" />
    </span>
  );
}

export function ProductWindow({
  caption,
  children,
  className = "",
  ...properties
}: ComponentProps<"div"> & { caption: ReactNode }) {
  return (
    <div
      {...properties}
      className={`overflow-hidden rounded-[10px] border-2 border-sign-ink bg-panel-white text-sign-ink ${className}`}
    >
      <div className="flex h-10 items-center justify-between border-b-2 border-disabled-fill px-4">
        <WindowDots />
        <span className="text-sm font-bold text-timetable-grey">{caption}</span>
      </div>
      {children}
    </div>
  );
}
