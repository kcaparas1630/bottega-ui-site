import { componentCount } from "@/shared/site-map";
import { limits } from "@/shared/package-facts";
import { sectionHeading, sectionLead } from "./type-scale";

export function ScopeSection() {
  return (
    <section aria-labelledby="scope" className="px-9 pt-32 pb-24 md:px-[88px]">
      <div className="grid max-w-6xl gap-12">
        <div className="grid max-w-[44rem] gap-5">
          <h2 data-reveal-item id="scope" className={sectionHeading}>
            What it isn&apos;t.
          </h2>
          <p data-reveal-item className={sectionLead}>
            Not a big neutral kit. {componentCount} components, each designed to
            the last state, rather than fifty you restyle.
          </p>
        </div>

        <dl className="grid max-w-5xl gap-y-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-x-16">
          {limits.map((limit) => (
            <div key={limit.title} className="contents">
              <dt
                data-reveal-item
                className="text-[clamp(1.5rem,2.4vw,2rem)] leading-tight font-extrabold tracking-[-0.02em] text-balance"
              >
                {limit.title}
              </dt>
              <dd
                data-reveal-item
                className="-mt-5 text-lg leading-relaxed font-medium text-timetable-grey md:mt-0"
              >
                {limit.detail}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
