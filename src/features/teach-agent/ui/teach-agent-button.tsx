"use client";

import { useRef } from "react";
import { useCopy } from "@/shared/clipboard";
import { agentLessonHref } from "@/shared/site-map";
import { SwapText } from "@/shared/ui";

const tones = {
  ink: {
    button:
      "border-panel-white/40 text-panel-white hover:border-panel-white hover:bg-panel-white/10",
    note: "text-panel-white/70",
    link: "text-panel-white",
  },
  stone: {
    button:
      "border-sign-ink bg-panel-white text-sign-ink hover:bg-stone-ground",
    note: "text-timetable-grey",
    link: "text-sign-ink",
  },
} as const;

function fetchLesson() {
  return fetch(agentLessonHref).then((response) =>
    response.ok ? response.text() : Promise.reject(new Error("No lesson")),
  );
}

export function TeachAgentButton({
  tone = "stone",
}: {
  tone?: keyof typeof tones;
}) {
  const [state, , copyWhenLoaded] = useCopy();
  const lesson = useRef<Promise<string> | undefined>(undefined);
  const look = tones[tone];
  const load = () => (lesson.current ??= fetchLesson());

  return (
    <div className="grid justify-items-start gap-2">
      <button
        type="button"
        className={`inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-control border-2 px-4 text-base font-bold transition-colors duration-(--motion-quick) focus-visible:focus-ring motion-reduce:transition-none ${look.button}`}
        onPointerEnter={() => {
          void load();
        }}
        onFocus={() => {
          void load();
        }}
        onClick={() => {
          copyWhenLoaded(load());
        }}
      >
        <SwapText>
          {state === "copied" ? "Copied for your agent" : "Teach your agent"}
        </SwapText>
      </button>
      <p role="status" className={`text-sm font-bold ${look.note}`}>
        {state === "copied" && (
          <span className="sr-only">
            Copied Getting started and the docs index for your agent
          </span>
        )}
        {state === "blocked" && (
          <>
            Copying is blocked here.{" "}
            <a
              className={`underline underline-offset-4 ${look.link}`}
              href={agentLessonHref}
            >
              Open the lesson and copy it
            </a>
            .
          </>
        )}
      </p>
    </div>
  );
}
