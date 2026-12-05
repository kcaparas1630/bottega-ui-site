"use client";

import { type KeyboardEvent, useId } from "react";

export function Tabs<Id extends string>({
  label,
  tabs,
  selected,
  onSelect,
  panel,
  className = "",
  tabClassName = "",
}: {
  label: string;
  tabs: readonly { id: Id; label: string }[];
  selected: Id;
  onSelect: (id: Id) => void;
  panel: string;
  className?: string;
  tabClassName?: string;
}) {
  const prefix = useId();

  const moveWithArrows = (event: KeyboardEvent) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

    const index = tabs.findIndex((tab) => tab.id === selected);
    const step = event.key === "ArrowRight" ? 1 : -1;
    const next = tabs.at((index + step) % tabs.length);

    if (!next) return;

    onSelect(next.id);
    document.getElementById(`${prefix}-${next.id}`)?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label={label}
      className={`flex gap-1 ${className}`}
      onKeyDown={moveWithArrows}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          id={`${prefix}-${tab.id}`}
          aria-selected={selected === tab.id}
          aria-controls={panel}
          tabIndex={selected === tab.id ? 0 : -1}
          className={`min-h-10 rounded-control border-2 border-transparent px-3 text-[15px] font-bold whitespace-nowrap text-timetable-grey hover:text-sign-ink focus-visible:focus-ring aria-selected:border-sign-ink aria-selected:bg-panel-white aria-selected:text-sign-ink ${tabClassName}`}
          onClick={() => {
            onSelect(tab.id);
          }}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
