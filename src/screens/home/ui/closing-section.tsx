import { InstallActions } from "./install-actions";

export function ClosingSection() {
  return (
    <section
      aria-labelledby="close"
      className="mt-16 bg-sign-ink text-panel-white"
    >
      <div className="grid justify-items-start gap-10 px-9 pt-28 pb-24 md:px-[88px] md:pt-36">
        <h2
          data-split-lines
          id="close"
          className="max-w-5xl text-[clamp(3rem,6.5vw,5.5rem)] leading-[0.9] font-extrabold tracking-[-0.04em] text-balance"
        >
          Are you ready to make it yours?
        </h2>
        <div data-reveal-item>
          <InstallActions tone="ink" />
        </div>
      </div>
    </section>
  );
}
