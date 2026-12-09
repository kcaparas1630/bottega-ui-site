"use client";

import { commissions, ticketOf } from "../model/commissions";
import { useJob } from "../model/job";
import { loadedFaces } from "./fonts";
import { PaintStrip } from "./paint-strip";

export function JobLine({ whereabouts }: { whereabouts: string }) {
  const ticket = ticketOf(commissions[useJob()], loadedFaces);

  return (
    <p className="job-line">
      <span className="job-line-number">Job {ticket.number}</span>
      <span>{ticket.client}</span>
      <PaintStrip paint={ticket.paint} />
      <span>{whereabouts}</span>
    </p>
  );
}
