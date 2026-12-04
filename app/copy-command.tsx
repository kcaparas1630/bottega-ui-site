"use client";

import { SwapText } from "./_shared/swap-text";
import { useCopy } from "./_shared/use-copy";

const tones = {
  ink: {
    frame: "border-panel-white/40",
    command: "text-panel-white",
    button:
      "text-panel-white/70 hover:bg-panel-white/15 hover:text-panel-white",
    blocked: "text-panel-white/70",
  },
  stone: {
    frame: "border-sign-ink bg-panel-white",
    command: "text-sign-ink",
    button: "text-timetable-grey hover:bg-stone-ground hover:text-sign-ink",
    blocked: "text-timetable-grey",
  },
} as const;

export function CopyCommand({
  command,
  label,
  tone = "stone",
}: {
  command: string;
  /** What the command is, read after "Copy" by assistive technology. */
  label: string;
  tone?: keyof typeof tones;
}) {
  const [state, copy] = useCopy();
  const look = tones[tone];

  return (
    <div className="grid justify-items-start gap-2">
      <div
        className={`inline-flex min-h-12 items-center gap-4 rounded-control border-2 pr-0.5 pl-4 ${look.frame}`}
      >
        <code className={`font-mono text-[15px] ${look.command}`}>
          {command}
        </code>
        <button
          type="button"
          className={`min-h-11 cursor-pointer rounded-tag px-2.5 text-sm font-bold transition-colors duration-(--motion-quick) focus-visible:focus-ring motion-reduce:transition-none ${look.button}`}
          onClick={() => {
            copy(command);
          }}
        >
          <SwapText>{state === "copied" ? "Copied" : "Copy"}</SwapText>
          <span className="sr-only"> {label}</span>
        </button>
      </div>
      <p role="status" className={`text-sm font-bold ${look.blocked}`}>
        {state === "copied" && <span className="sr-only">Copied {label}</span>}
        {state === "blocked" &&
          "Copying is blocked here. Select the command and copy it."}
      </p>
    </div>
  );
}
