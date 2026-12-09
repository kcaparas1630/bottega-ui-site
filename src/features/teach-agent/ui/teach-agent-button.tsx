"use client";

import { useRef } from "react";
import { useCopy } from "@/shared/clipboard";
import { agentLessonHref } from "@/shared/site-map";
import { SwapText } from "@/shared/ui";

function fetchLesson() {
  return fetch(agentLessonHref).then((response) =>
    response.ok ? response.text() : Promise.reject(new Error("No lesson")),
  );
}

export function TeachAgentButton() {
  const { state, copyWhenLoaded } = useCopy();
  const lesson = useRef<Promise<string> | undefined>(undefined);
  const load = () => (lesson.current ??= fetchLesson());

  return (
    <div className="grid justify-items-start gap-2">
      <button
        type="button"
        className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-control border-2 border-sign-ink bg-panel-white px-4 text-base font-bold text-sign-ink transition-colors duration-(--motion-quick) hover:bg-stone-ground focus-visible:focus-ring motion-reduce:transition-none"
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
      <p role="status" className="text-sm font-bold text-timetable-grey">
        {state === "copied" && (
          <span className="sr-only">
            Copied Getting started and the docs index for your agent
          </span>
        )}
        {state === "blocked" && (
          <>
            Copying is blocked here.{" "}
            <a
              className="text-sign-ink underline underline-offset-4"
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
