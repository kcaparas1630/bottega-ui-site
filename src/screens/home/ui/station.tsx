import type { ReactNode } from "react";
import type { stationAt } from "../model/stations";
import { StationStamp } from "./station-stamp";

export type StationStampWords = { word: string; line: string; label: string };

export function Station({
  station: { key, number, name, claim, body },
  stamp,
  children,
}: {
  station: ReturnType<typeof stationAt>;
  stamp: StationStampWords;
  children: ReactNode;
}) {
  return (
    <li id={`station-${key}`} data-reveal-item className="station">
      <div className="station-mark">
        <span aria-hidden="true" className="station-number">
          {String(number).padStart(2, "0")}
        </span>
        <StationStamp {...stamp} />
      </div>
      <div className="grid min-w-0 items-start gap-x-12 gap-y-6 xl:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="grid gap-3">
          <h3 className="station-name">{name}</h3>
          <p className="max-w-[30rem] text-lg leading-relaxed font-medium text-timetable-grey">
            <strong className="font-extrabold text-sign-ink">{claim}</strong>{" "}
            {body}
          </p>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </li>
  );
}
