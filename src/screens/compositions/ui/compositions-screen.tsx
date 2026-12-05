import { pageMetadata } from "@/shared/site-map";
import { compositions } from "../model/compositions";
import { CompositionSection } from "./composition-section";

export const compositionsMetadata = pageMetadata({
  title: "Compositions · bottega-ui",
  description:
    "A checkout and a settings form, built only from bottega-ui components and layout.",
  path: "/compositions",
});

export function CompositionsScreen() {
  return (
    <main
      id="content"
      tabIndex={-1}
      className="px-6 pt-20 pb-32 outline-none md:px-14"
    >
      <div className="grid gap-28">
        <header className="grid max-w-[46rem] gap-6 md:px-8">
          <h1 className="text-[clamp(3rem,7vw,5.5rem)] leading-[0.9] font-extrabold tracking-[-0.04em]">
            Compositions
          </h1>
          <p className="text-xl leading-relaxed font-medium text-timetable-grey">
            Two working screens, built from bottega-ui components and layout
            alone. Nothing you type leaves the page.
          </p>
        </header>

        {compositions.map((composition) => (
          <CompositionSection key={composition.id} composition={composition} />
        ))}
      </div>
    </main>
  );
}
