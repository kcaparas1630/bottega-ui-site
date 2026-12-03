"use client";

import { useState } from "react";

export function CopyCommand({
  command,
  label,
  tone = "stone",
}: {
  command: string;
  /** What the command is, read after "Copy" by assistive technology. */
  label: string;
  tone?: "stone" | "ink";
}) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={
        tone === "ink"
          ? "inline-flex min-h-12 items-center gap-4 rounded-control border-2 border-panel-white/40 pr-0.5 pl-4"
          : "inline-flex min-h-12 items-center gap-4 rounded-control border-2 border-sign-ink bg-panel-white pr-0.5 pl-4"
      }
    >
      <code
        className={
          tone === "ink"
            ? "font-mono text-[15px] text-panel-white"
            : "font-mono text-[15px] text-sign-ink"
        }
      >
        {command}
      </code>
      <button
        type="button"
        className={
          tone === "ink"
            ? "min-h-11 cursor-pointer rounded-tag px-2.5 text-sm font-bold text-panel-white/70 transition-colors duration-(--motion-quick) hover:bg-panel-white/15 hover:text-panel-white focus-visible:focus-ring"
            : "min-h-11 cursor-pointer rounded-tag px-2.5 text-sm font-bold text-timetable-grey transition-colors duration-(--motion-quick) hover:bg-stone-ground hover:text-sign-ink focus-visible:focus-ring"
        }
        onClick={() => {
          navigator.clipboard.writeText(command).then(
            () => {
              setCopied(true);
              window.setTimeout(() => {
                setCopied(false);
              }, 2000);
            },
            () => {
              setFailed(true);
            },
          );
        }}
      >
        {copied ? "Copied" : "Copy"}
        <span className="sr-only"> {label}</span>
      </button>
      <span role="status" className="sr-only">
        {copied
          ? `Copied ${label}`
          : failed
            ? "Copying is blocked here. Select the command and copy it."
            : ""}
      </span>
    </div>
  );
}
