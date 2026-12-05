import { defaultFace, DefaultLine, designedUnlit } from "./panel";

export function TheLine() {
  return (
    <section id="designed" tabIndex={-1} data-panel className="outline-none">
      <div className="sticky top-0 grid min-h-lvh grid-rows-[1fr_auto_1fr]">
        <div
          className={`default-panel grid content-end px-6 pt-16 pb-10 md:px-14 md:pb-14 ${defaultFace}`}
        >
          <DefaultLine>
            So I drew a line. Everything above it is default.
          </DefaultLine>
        </div>
        <div className="bg-stone-ground">
          <div
            data-line
            role="presentation"
            className="h-3.5 origin-left border-y-2 border-sign-ink bg-line-yellow"
          />
        </div>
        <div className="grid content-start bg-stone-ground px-6 pt-10 pb-16 md:px-14 md:pt-14">
          <p
            data-enter
            data-read={designedUnlit}
            className="max-w-[14ch] text-[clamp(2.75rem,8vw,6.5rem)] leading-[1] font-extrabold tracking-[-0.045em]"
          >
            Everything below it is designed.
          </p>
        </div>
      </div>
    </section>
  );
}
