"use client";

import { type ReactNode, useRef } from "react";
import { flushSync } from "react-dom";
import { prefersStillness } from "@/shared/motion";
import { type CommissionKey, commissions } from "../model/commissions";
import { type Present, useCommissionShow } from "../model/use-commission-show";
import { InstallActions } from "./install-actions";
import { JobTicket } from "./job-ticket";
import { HabitTracker } from "./pieces/habit-tracker";
import { RadioApp } from "./pieces/radio-app";
import { TableBooking } from "./pieces/table-booking";
import { TicketDesk } from "./pieces/ticket-desk";

const pieces: Record<CommissionKey, () => ReactNode> = {
  house: TicketDesk,
  radio: RadioApp,
  booking: TableBooking,
  habits: HabitTracker,
};

function wipeFrom(bench: HTMLElement, origin: HTMLElement) {
  const box = bench.getBoundingClientRect();
  const spot = origin.getBoundingClientRect();
  const root = document.documentElement.style;

  root.setProperty(
    "--wipe-x",
    `${String(spot.left + spot.width / 2 - box.left)}px`,
  );
  root.setProperty(
    "--wipe-y",
    `${String(spot.top + spot.height / 2 - box.top)}px`,
  );
}

export function Bench({ version, tests }: { version: string; tests: number }) {
  const bench = useRef<HTMLElement>(null);

  const present: Present = (index, apply) => {
    const section = bench.current;
    const origin =
      section?.querySelectorAll<HTMLElement>("[data-client]")[index];

    if (
      !section ||
      !origin ||
      prefersStillness() ||
      !("startViewTransition" in document)
    ) {
      apply();

      return;
    }

    wipeFrom(section, origin);
    document.startViewTransition(() => {
      flushSync(apply);
    });
  };

  const show = useCommissionShow(commissions.length, present);
  const commission = commissions[show.at];

  return (
    <section
      ref={bench}
      aria-labelledby="claim"
      data-commission={commission.key}
      style={commission.variables}
      className="bench bg-stone-ground px-6 pt-8 pb-12 font-house text-sign-ink md:px-14 lg:grid lg:min-h-[calc(100svh-72px)] lg:content-center lg:py-8"
      onPointerDown={show.stop}
      onKeyDown={show.stop}
      onFocus={show.stop}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") show.rest(true);
      }}
      onPointerLeave={() => {
        show.rest(false);
      }}
    >
      <span aria-hidden="true" className="bench-number">
        {String(show.at + 1).padStart(2, "0")}
      </span>
      <div className="relative mx-auto grid w-full max-w-[92rem] items-start gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="grid gap-5">
          <h1
            id="claim"
            className="bench-rise text-[clamp(2.75rem,5.2vw,4.75rem)] leading-[0.92] font-extrabold tracking-[-0.04em] text-balance"
          >
            <span>Looks like you made it.</span>
          </h1>
          <p className="bench-enter bench-enter--2 max-w-[34rem] text-lg leading-relaxed font-medium text-timetable-grey md:text-xl">
            One package of React components. Commission a look with a few tokens
            and it is yours. The keyboard and the accessibility are already
            done.
          </p>
          <div className="bench-enter bench-enter--3">
            <InstallActions />
          </div>
        </div>

        <div className="bench-enter bench-enter--4 min-w-0">
          <JobTicket
            at={show.at}
            playing={show.playing}
            version={version}
            tests={tests}
            onChoose={show.choose}
            onToggle={show.toggle}
          />
          <div className="bench-piece rounded-panel border-2 border-ink-edge bg-panel-white p-5 md:p-8">
            {commissions.map((each, index) => {
              const Piece = pieces[each.key];

              return (
                <div
                  key={each.key}
                  className="bench-piece-slot font-house"
                  style={{ "--font-house": each.face }}
                  data-on={index === show.at ? "" : undefined}
                  inert={index !== show.at}
                >
                  <Piece />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
