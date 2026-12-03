import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { readReceipts } from "../_home/receipts";
import { CopyCommand } from "../copy-command";
import { AboutMotion } from "./about-motion";
import { MotionProof, StatesProof } from "./proofs";

export const metadata: Metadata = {
  title: "Why we drew the line · bottega-ui",
  description:
    "Why bottega-ui exists: a site built with AI in under an hour looked like every other one, and the hard parts were still done by hand.",
};

/** The grey a default sentence's words wait in before they are read. */
const defaultUnlit = "#8f8f8f";
/** The same, on the stone ground below the line. */
const designedUnlit = "#85857d";

/** A sentence of the story on the default side: centred, in the default face. */
function DefaultLine({ children }: { children: ReactNode }) {
  return (
    <p
      data-read={defaultUnlit}
      className="mx-auto max-w-[24ch] text-center text-[clamp(1.75rem,4.4vw,3.25rem)] leading-[1.22] font-bold text-[#111] md:max-w-[26ch]"
    >
      {children}
    </p>
  );
}

function DefaultScreen({ children }: { children: ReactNode }) {
  return (
    <section className="grid min-h-[78svh] content-center gap-10 px-6 py-16 md:px-14">
      {children}
    </section>
  );
}

/** One of the three cards every default page has. It says nothing on purpose. */
function DefaultCard({ children }: { children: ReactNode }) {
  return (
    <div className="grid content-start gap-3 rounded-xl border border-[#e5e5e5] bg-white p-3 shadow-[0_4px_16px_rgba(0,0,0,0.06)] md:gap-4 md:p-6">
      <span className="grid size-9 place-items-center rounded-lg bg-[#eff4ff] text-[#2563eb] md:size-11">
        <svg
          viewBox="0 0 20 20"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
        >
          {children}
        </svg>
      </span>
      <span className="h-2.5 w-3/4 rounded-full bg-[#d4d4d4]" />
      <span className="h-2 w-full rounded-full bg-[#ececec]" />
      <span className="h-2 w-2/3 rounded-full bg-[#ececec]" />
    </div>
  );
}

/** One rule of the designed side, with something live beside it when there is one. */
function Rule({
  title,
  children,
  proof,
}: {
  title: string;
  children: ReactNode;
  proof?: ReactNode;
}) {
  return (
    <section className="grid min-h-[72svh] content-center gap-10 border-t-2 border-sign-ink px-6 py-20 md:px-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-center lg:gap-20">
      <div className="grid gap-6">
        <h2 className="text-[clamp(2.25rem,6vw,4.75rem)] leading-[0.95] font-extrabold tracking-[-0.04em]">
          {title}
        </h2>
        <p
          data-read={designedUnlit}
          className="max-w-[30ch] text-[clamp(1.625rem,2.6vw,2.125rem)] leading-[1.25] font-bold tracking-[-0.01em]"
        >
          {children}
        </p>
      </div>
      {proof}
    </section>
  );
}

function ProofPanel({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-panel border-2 border-sign-ink bg-panel-white p-5 md:p-7">
      {children}
    </div>
  );
}

export default function About() {
  const [tests, , violations] = readReceipts().rows;

  return (
    <main id="content" tabIndex={-1} className="outline-none">
      <AboutMotion />

      {/* Above the line: the default. Drawn the way every generated page is. */}
      <div className="bg-white font-[Arial,Helvetica,sans-serif] text-[#111]">
        <section className="grid min-h-[calc(100svh-72px)] content-center justify-items-center gap-7 px-6 py-16 text-center md:px-14">
          <p className="rounded-full border border-[#e5e5e5] bg-[#f5f5f5] px-3.5 py-1.5 text-[13px] text-[#555] shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
            About bottega-ui
          </p>
          <h1 className="max-w-[14ch] text-[clamp(2.75rem,8vw,5.5rem)] leading-[1.05] font-bold tracking-[-0.02em]">
            Why we drew the line
          </h1>
          <p className="max-w-[34rem] text-lg leading-relaxed text-[#555]">
            This part of the page is drawn in the default look on purpose. Keep
            scrolling.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="#story"
              className="inline-flex min-h-11 items-center rounded-lg bg-[#2563eb] px-5 text-[15px] font-bold text-white shadow-[0_4px_12px_rgba(37,99,235,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
            >
              Read the story
            </a>
            <Link
              href="/docs"
              className="inline-flex min-h-11 items-center rounded-lg border border-[#cfcfcf] bg-white px-5 text-[15px] font-bold text-[#111] shadow-[0_1px_2px_rgba(0,0,0,0.06)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
            >
              Get started
            </Link>
          </div>
        </section>

        <div id="story" tabIndex={-1} className="outline-none">
          <DefaultScreen>
            <DefaultLine>
              I love building websites. One used to take me weeks.
            </DefaultLine>
          </DefaultScreen>

          <DefaultScreen>
            <DefaultLine>
              Then I built one with AI, and it took less than an hour. It felt
              like magic.
            </DefaultLine>
          </DefaultScreen>

          <DefaultScreen>
            <DefaultLine>
              It kept feeling like magic until I noticed that my site looked
              like everyone else&apos;s magic site.
            </DefaultLine>
            <DefaultLine>
              They all had the small pill above the headline, the two buttons
              side by side, and the three cards with an icon in a rounded
              square, because AI designs from what it has already seen.
            </DefaultLine>
            <div
              aria-hidden="true"
              className="mx-auto grid w-full max-w-3xl grid-cols-3 gap-2.5 md:gap-5"
            >
              <DefaultCard>
                <path d="M11 2 4 11h5l-1 7 7-9h-5l1-7Z" />
              </DefaultCard>
              <DefaultCard>
                <path d="M10 2.5 16 5v4.5c0 3.5-2.5 6.5-6 8-3.500-1.500-6-4.500-6-8V5l6-2.500Z" />
              </DefaultCard>
              <DefaultCard>
                <circle cx="10" cy="10" r="7.25" />
                <path d="M10 6v4l2.500 2.500" />
              </DefaultCard>
            </div>
          </DefaultScreen>

          <DefaultScreen>
            <DefaultLine>
              This is that page. I have built it before, and so have you.
            </DefaultLine>
          </DefaultScreen>

          <DefaultScreen>
            <DefaultLine>
              That hour didn&apos;t include the hard parts: making the site work
              with a keyboard, on a phone, quickly, for someone who has never
              seen it.
            </DefaultLine>
            <DefaultLine>
              At work I did those by hand on top of the same kit as everyone
              else, on one project and then again on the next.
            </DefaultLine>
          </DefaultScreen>

          <section className="grid content-end px-6 pt-24 pb-14 md:px-14">
            <DefaultLine>
              So I drew a line. Everything above it is default.
            </DefaultLine>
          </section>
        </div>
      </div>

      {/* The line. */}
      <div className="bg-stone-ground">
        <div
          data-line
          role="presentation"
          className="h-3.5 origin-left border-y-2 border-sign-ink bg-line-yellow"
        />
      </div>

      {/* Below the line: the designed. */}
      <div>
        <section className="grid min-h-[70svh] content-center px-6 py-20 md:px-14">
          <p
            data-read={designedUnlit}
            className="max-w-[14ch] text-[clamp(3rem,9vw,7.5rem)] leading-[0.92] font-extrabold tracking-[-0.045em]"
          >
            Everything below it is designed.
          </p>
        </section>

        <Rule
          title="Every state is designed."
          proof={
            <ProofPanel>
              <StatesProof />
            </ProofPanel>
          }
        >
          A component is finished when its last state is: hover, keyboard focus,
          pressed, disabled, loading, invalid, empty and long text.
        </Rule>

        <Rule
          title="Motion has a reason."
          proof={
            <ProofPanel>
              <MotionProof />
            </ProofPanel>
          }
        >
          Each animation explains a change, and nothing loops for decoration.
        </Rule>

        <Rule
          title="Accessibility is checked by tests."
          proof={
            <dl className="grid grid-cols-2 gap-6">
              {[tests, violations].map(
                (row) =>
                  row && (
                    <div
                      key={row.title}
                      className="grid gap-2 border-t-[6px] border-sign-ink pt-4"
                    >
                      <dd className="text-[clamp(3.5rem,8vw,6rem)] leading-none font-extrabold tracking-[-0.05em] tabular-nums">
                        {row.figure}
                      </dd>
                      <dt className="text-base font-bold text-timetable-grey">
                        {row.title}
                      </dt>
                    </div>
                  ),
              )}
            </dl>
          }
        >
          There are {tests?.figure} of them, and the checker reports{" "}
          {violations?.figure} violations.
        </Rule>

        <Rule title="Nothing is there by default.">
          There&apos;s no gradient headline, no glass card, no sparkle icon, and
          no typeface used because it came with the framework.
        </Rule>

        <Rule
          title="You install it and upgrade it."
          proof={
            <CopyCommand
              command="npm install bottega-ui"
              label="the install command"
            />
          }
        >
          You don&apos;t copy it into your app and maintain it yourself.
        </Rule>

        <section className="grid min-h-[80svh] content-center gap-10 border-t-2 border-sign-ink bg-line-yellow px-6 py-24 md:px-14">
          <p className="max-w-[20ch] text-[clamp(2.5rem,7vw,5.75rem)] leading-[0.95] font-extrabold tracking-[-0.04em]">
            If the top of this page looked like your last project, the rest is
            for you.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              href="/docs"
              className="inline-flex min-h-12 items-center rounded-control border-2 border-sign-ink bg-sign-ink px-[22px] text-base font-bold text-panel-white hover:bg-panel-white hover:text-sign-ink focus-visible:focus-ring"
            >
              Get started
            </Link>
            <a
              href="https://github.com/kcaparas1630/bottega-ui"
              className="text-base font-bold underline decoration-2 underline-offset-4"
            >
              Read the source on GitHub
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
