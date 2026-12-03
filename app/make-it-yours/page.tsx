import type { Metadata } from "next";
import { Playground } from "./playground";

export const metadata: Metadata = {
  title: "Make it yours · bottega-ui",
  description:
    "Change the colours, type, corners and motion of bottega-ui, watch a checkout restyle, and copy the CSS.",
};

const covers = [
  {
    title: "What tokens change",
    detail:
      "The forward colour, ink, surface and ground, the typeface, the corners of square controls, and how fast and how far things move. Every component reads them, so one line of CSS reaches every button, field and stepper in your app, and upgrades keep working.",
  },
  {
    title: "What they leave alone",
    detail:
      "Layout, sizes and spacing, the 2px border width, the greys for help text and disabled states, the red for errors, and round parts such as the switch and radio marks. Those are part of the design, not settings.",
  },
  {
    title: "When to eject instead",
    detail:
      "If you need a component to be built differently, not just coloured differently, eject it: take its source into your app and change it there, while the rest keep upgrading. That will be one command with the shadcn command-line tool once the registry is published. A class passed in className covers smaller changes to one instance.",
  },
] as const;

export default function MakeItYours() {
  return (
    <main
      id="content"
      tabIndex={-1}
      className="outline-none px-6 pt-20 pb-32 md:px-[88px]"
    >
      <div className="grid max-w-6xl gap-16">
        <header className="grid max-w-[46rem] gap-6">
          <h1 className="text-[clamp(3rem,7vw,5.5rem)] leading-[0.9] font-extrabold tracking-[-0.04em]">
            Make it yours
          </h1>
          <p className="text-xl leading-relaxed font-medium text-timetable-grey">
            bottega-ui draws its colours, type, corners and motion from CSS
            custom properties. Change them here and the checkout restyles. You
            keep installing and upgrading the package; nothing is ejected.
          </p>
        </header>

        <Playground />

        <section
          aria-labelledby="what-tokens-cover"
          className="grid gap-8 border-t-2 border-sign-ink pt-8"
        >
          <h2
            id="what-tokens-cover"
            className="text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-extrabold tracking-[-0.03em]"
          >
            What changing tokens covers
          </h2>
          <ul className="grid gap-10 lg:grid-cols-3 lg:gap-8">
            {covers.map((cover) => (
              <li
                key={cover.title}
                className="grid content-start gap-3 border-t-2 border-disabled-fill pt-5"
              >
                <h3 className="text-xl font-extrabold tracking-[-0.02em]">
                  {cover.title}
                </h3>
                <p className="text-base leading-relaxed font-medium text-timetable-grey">
                  {cover.detail}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
