import { lookalikes } from "../model/home-content";
import { sectionHeading, sectionLead } from "./type-scale";

function Lookalike({ look }: { look: (typeof lookalikes)[number] }) {
  return (
    <div
      data-reveal-item
      className={`grid gap-3 border border-[#dedede] bg-white p-5 font-[Arial,sans-serif] shadow-[0_1px_3px_rgba(0,0,0,0.08)] ${look.radius}`}
    >
      <span className="text-sm text-[#666]">{look.app}</span>
      <span className={`h-9 border border-[#cfcfcf] bg-white ${look.radius}`} />
      <span
        className={`inline-flex h-9 w-fit items-center px-4 text-sm text-white ${look.button} ${look.radius}`}
      >
        Continue
      </span>
    </div>
  );
}

export function ProblemSection() {
  return (
    <section
      aria-labelledby="problem"
      className="px-9 pt-28 pb-32 md:px-[88px]"
    >
      <div className="grid max-w-6xl gap-14">
        <div className="grid gap-8">
          <h2
            data-reveal-item
            id="problem"
            className={`max-w-4xl ${sectionHeading}`}
          >
            Every app is starting to look the same.
          </h2>
          <p data-reveal-item className={`max-w-[38rem] ${sectionLead}`}>
            The same neutral kit, the same default focus ring, the same
            generated landing page. Defaults are fine until they are
            everyone&apos;s. bottega-ui draws the line on the other side of
            them.
          </p>
        </div>

        <figure className="grid gap-5">
          <div aria-hidden="true" className="grid gap-4 md:grid-cols-3">
            {lookalikes.map((look) => (
              <Lookalike key={look.app} look={look} />
            ))}
          </div>
          <figcaption
            data-reveal-item
            className="text-lg font-bold text-sign-ink"
          >
            Three made-up apps, three kits, one look.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
