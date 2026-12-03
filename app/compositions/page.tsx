import type { Metadata } from "next";
import { CompositionSlot } from "./composition-slot";

export const metadata: Metadata = {
  title: "Compositions · bottega-ui",
  description:
    "A checkout and a settings form, built only from bottega-ui components and layout.",
};

const source =
  "https://github.com/kcaparas1630/bottega-ui-site/blob/main/app/compositions";

const compositions = [
  {
    id: "checkout",
    name: "checkout",
    heading: "A checkout",
    caption: "Checkout, with bottega-ui",
    file: "checkout.tsx",
    reserve: "min-h-[28rem]",
    body: "Three steps on one Stepper. The cart is a List with a quiet Remove on each row. Delivery takes Fields, a Select for the city, a RadioGroup for the speed and a CheckboxGroup for gift options, with a running total beside them. Continue checks every field, marks the ones to fix and moves focus to the first, then shows the loading state before it moves on. Done steps can be returned to from the Stepper.",
    uses: "Stepper, List, ListRow, Button, Field, TextInput, Select, RadioGroup, Radio, CheckboxGroup, Checkbox",
  },
  {
    id: "settings",
    name: "settings",
    heading: "A settings form",
    caption: "Shop settings, with bottega-ui",
    file: "settings-form.tsx",
    reserve: "min-h-[40rem]",
    body: "Switches for notifications, which take effect at once, so they sit outside the form. The shop details save with one primary Button, and the description is a Textarea with a 160-character limit. Deleting the shop is a destructive Button that asks for a ticked Checkbox first.",
    uses: "Switch, Field, TextInput, Select, Textarea, Button, Checkbox",
  },
] as const;

export default function Compositions() {
  return (
    <main
      id="content"
      tabIndex={-1}
      className="px-6 pt-20 pb-32 outline-none md:px-14"
    >
      <div className="grid gap-24">
        <header className="grid max-w-[46rem] gap-6 md:px-8">
          <h1 className="text-[clamp(3rem,7vw,5.5rem)] leading-[0.9] font-extrabold tracking-[-0.04em]">
            Compositions
          </h1>
          <p className="text-xl leading-relaxed font-medium text-timetable-grey">
            Screens built by hand from bottega-ui components and nothing else
            but layout. Both work: type, choose, submit and make mistakes. The
            names and addresses are made up, and nothing you enter leaves the
            page.
          </p>
        </header>

        {compositions.map((composition) => (
          <section
            key={composition.id}
            aria-labelledby={composition.id}
            className="grid gap-10"
          >
            <div className="grid gap-x-16 gap-y-5 md:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
              <h2
                id={composition.id}
                className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.92] font-extrabold tracking-[-0.04em] text-balance"
              >
                {composition.heading}
              </h2>
              <div className="grid max-w-[40rem] content-start gap-4 text-lg leading-relaxed font-medium text-timetable-grey">
                <p>{composition.body}</p>
                <p>
                  <span className="font-bold text-sign-ink">Uses: </span>
                  {composition.uses}.
                </p>
                <a
                  href={`${source}/${composition.file}`}
                  className="inline-flex min-h-11 w-fit items-center font-bold text-sign-ink underline decoration-2 underline-offset-4"
                >
                  Read {composition.file} on GitHub
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-[10px] border-2 border-sign-ink bg-panel-white text-sign-ink">
              <div className="flex h-10 items-center justify-between border-b-2 border-disabled-fill px-4">
                <span className="flex gap-2" aria-hidden="true">
                  <span className="size-3 rounded-full bg-disabled-fill" />
                  <span className="size-3 rounded-full bg-disabled-fill" />
                  <span className="size-3 rounded-full bg-disabled-fill" />
                </span>
                <span className="text-sm font-bold text-timetable-grey">
                  {composition.caption}
                </span>
              </div>
              <div className={`px-6 py-8 md:px-10 md:py-10 ${composition.reserve}`}>
                <CompositionSlot name={composition.name} />
              </div>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
