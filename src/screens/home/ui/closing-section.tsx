import { limits } from "@/shared/package-facts";

export function ClosingSection() {
  return (
    <section aria-labelledby="close" className="bg-sign-ink text-panel-white">
      <div className="grid gap-8 px-9 pt-12 pb-12 md:px-[88px] md:pt-16 md:pb-14">
        <h2
          data-split-lines
          id="close"
          className="max-w-5xl text-[clamp(3rem,6.5vw,5.5rem)] leading-[0.9] font-extrabold tracking-[-0.04em] text-balance"
        >
          Are you ready to make it yours?
        </h2>

        <div className="grid max-w-5xl gap-6">
          <h3
            data-reveal-item
            className="text-2xl leading-tight font-extrabold"
          >
            Limits
          </h3>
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
