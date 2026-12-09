"use client";

import { SwapText } from "@/shared/ui";
import { commissions, ticketOf } from "../model/commissions";
import { loadedFaces } from "./fonts";
import { PaintStrip } from "./paint-strip";
import { Stamp } from "./stamp";

export function JobTicket({
  at,
  playing,
  version,
  tests,
  onChoose,
  onToggle,
}: {
  at: number;
  playing: boolean;
  version: string;
  tests: number;
  onChoose: (index: number) => void;
  onToggle: () => void;
}) {
  const ticket = ticketOf(commissions[at], loadedFaces);

  return (
    <div className="job-ticket">
      <div className="job-ticket-head">
        <h2 className="job-ticket-title">Job ticket</h2>
        <span className="job-ticket-number">{ticket.number}</span>
        <button
          type="button"
          className="job-ticket-play"
          onClick={(event) => {
            event.stopPropagation();
            onToggle();
          }}
          onPointerDown={(event) => {
            event.stopPropagation();
          }}
          onFocus={(event) => {
            event.stopPropagation();
          }}
          onKeyDown={(event) => {
            event.stopPropagation();
          }}
        >
          <SwapText>{playing ? "Pause" : "Play"}</SwapText>
          <span className="sr-only"> the four commissions</span>
        </button>
      </div>
      <div className="job-ticket-body">
        <fieldset className="job-ticket-clients">
          <legend className="ticket-label">Client, tick one</legend>
          {commissions.map((commission, index) => (
            <label key={commission.key} className="tick" data-client>
              <input
                type="radio"
                name="client"
                className="tick-input"
                checked={index === at}
                onChange={() => {
                  onChoose(index);
                }}
              />
              <span aria-hidden="true" className="tick-box" />
              {commission.client}
            </label>
          ))}
        </fieldset>
        <dl className="ticket-fields">
          <div className="ticket-field ticket-field--wide">
            <dt>Piece</dt>
            <dd>{ticket.piece}</dd>
          </div>
          <div className="ticket-field">
            <dt>Type</dt>
            <dd>{ticket.type}</dd>
          </div>
          <div className="ticket-field">
            <dt>Corners</dt>
            <dd>{ticket.corners}</dd>
          </div>
          <div className="ticket-field">
            <dt>Paint</dt>
            <dd>
              <PaintStrip paint={ticket.paint} />
            </dd>
          </div>
          <div className="ticket-field">
            <dt>Inspected</dt>
            <dd>{tests} tests</dd>
          </div>
        </dl>
        <Stamp
          key={ticket.number}
          className="stamp--ticket"
          word="Pass"
          line={`v${version}`}
          label={`Passed ${String(tests)} browser tests in version ${version}`}
        />
      </div>
    </div>
  );
}
