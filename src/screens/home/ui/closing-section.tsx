import { limits } from "@/shared/package-facts";
import { componentCount } from "@/shared/site-map";

export function ClosingSection() {
  return (
    <section aria-labelledby="close" className="bg-sign-ink text-panel-white">
      <div className="grid gap-10 px-9 pt-16 pb-14 md:px-[88px] md:pt-20">
        <h2
          data-split-lines
          id="close"
          className="max-w-5xl text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.9] font-extrabold tracking-[-0.04em] text-balance"
        >
          Are you ready to make it yours?
        </h2>

        <div className="grid max-w-5xl gap-6">
          <h3
            data-reveal-item
            className="text-2xl leading-tight font-extrabold"
          >
            What it isn&apos;t.
          </h3>
          <p
            data-reveal-item
            className="max-w-[44rem] text-lg leading-relaxed font-medium text-panel-white/70"
          >
            Not a big neutral kit. {componentCount} components, each designed to
            the last state, rather than fifty you restyle.
          </p>
          <dl className="grid gap-x-12 gap-y-6 md:grid-cols-3">
            {limits.map((limit) => (
              <div
                key={limit.title}
                data-reveal-item
                className="grid content-start gap-2 border-t-2 border-panel-white/25 pt-4"
              >
                <dt className="text-lg leading-snug font-extrabold">
                  {limit.title}
                </dt>
                <dd className="text-base leading-relaxed font-medium text-panel-white/70">
                  {limit.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
