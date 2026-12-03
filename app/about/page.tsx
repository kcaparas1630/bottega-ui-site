import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import { readReceipts } from "../_home/receipts";
import { CopyCommand } from "../copy-command";
import { AboutMotion } from "./about-motion";
import {
  ByHandExample,
  HardPartsExample,
  PartsExample,
  SameSitesExample,
  TimeExample,
} from "./default-examples";
import { MotionProof, StatesProof } from "./proofs";

export const metadata: Metadata = {
  title: "Why we drew the line · bottega-ui",
  description:
    "Why bottega-ui exists: a site built with AI in under an hour looked like every other one, and the hard parts were still done by hand.",
};

/** The grey a default sentence's words wait in before they are read. */
const defaultUnlit = "#80808a";
/** The same, on the stone ground below the line. */
const designedUnlit = "#85857d";

/**
 * The default side's typeface: a friendly geometric face of the kind a
 * generated page arrives in. Only this page loads it.
 */
const outfit = Outfit({ subsets: ["latin"], display: "swap" });
const defaultFace = outfit.className;

/**
 * One screen of the story. The motion holds its child still while it is
 * read; without motion it is simply one screen tall.
 */
function Panel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section data-panel>
      <div
        className={`sticky top-0 grid min-h-lvh content-center gap-8 px-6 py-12 md:gap-10 md:px-14 md:py-16 ${className}`}
      >
        {children}
      </div>
    </section>
  );
}

/** A sentence of the story on the default side: centred, in the default face. */
function DefaultLine({ children }: { children: ReactNode }) {
  return (
    <p
      data-enter
      data-read={defaultUnlit}
      className="mx-auto max-w-[24ch] text-center text-[clamp(1.75rem,4.4vw,3.25rem)] leading-[1.2] font-semibold tracking-[-0.025em] text-[#18181b] md:max-w-[26ch]"
    >
      {children}
    </p>
  );
}

function DefaultPanel({ children }: { children: ReactNode }) {
  return <Panel className="default-panel">{children}</Panel>;
}

const defaultCards = [
  {
    title: "Weeks",
    detail: "What a site used to take me.",
    icon: (
      <>
        <rect x="3" y="4.5" width="14" height="12.5" rx="2" />
        <path d="M3 8.500h14M7 3v3M13 3v3" />
      </>
    ),
  },
  {
    title: "Under an hour",
    detail: "What it took with AI.",
    icon: <path d="M11 2 4 11h5l-1 7 7-9h-5l1-7Z" />,
  },
  {
    title: "The same",
    detail: "How it looked beside everyone else's.",
    icon: (
      <>
        <rect x="7" y="7" width="10" height="10" rx="2" />
        <path d="M13 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
      </>
    ),
  },
] as const;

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
    <Panel className="border-t-2 border-sign-ink bg-stone-ground lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-center lg:gap-20">
      <div data-enter className="grid gap-5 md:gap-6">
        <h2 className="text-[clamp(2.25rem,6vw,4.75rem)] leading-[0.95] font-extrabold tracking-[-0.04em]">
          {title}
        </h2>
        <p
          data-read={designedUnlit}
          className="max-w-[30ch] text-[clamp(1.625rem,2.6vw,2.125rem)] leading-[1.22] font-bold tracking-[-0.01em]"
        >
          {children}
        </p>
      </div>
      {proof && <div data-enter>{proof}</div>}
    </Panel>
  );
}

function ProofPanel({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-panel border-2 border-sign-ink bg-panel-white p-4 md:p-7">
      {children}
    </div>
  );
}

export default function About() {
  const [tests, , violations] = readReceipts().rows;

  return (
    <main id="content" tabIndex={-1} className="outline-none">
      <AboutMotion />

      {/* Above the line: the default, as polished as a generated page comes. */}
      <div className={`${defaultFace} text-[#18181b]`}>
        <section className="default-panel grid min-h-[calc(100svh-72px)] content-center justify-items-center gap-6 px-6 py-12 text-center md:gap-8 md:px-14">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#e4e4e7] bg-white/70 py-1.5 pr-3.5 pl-2.5 text-[13px] font-medium text-[#3f3f46] shadow-[0_1px_2px_rgba(0,0,0,0.05)] backdrop-blur">
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="size-4 text-[#6366f1]"
              fill="currentColor"
            >
              <path d="M8 1.500 9.400 6l4.600 1.500L9.400 9 8 13.500 6.600 9 2 7.500 6.600 6 8 1.500ZM13 1l.500 1.500L15 3l-1.500.500L13 5l-.500-1.500L11 3l1.500-.500L13 1Z" />
            </svg>
            About bottega-ui
          </p>
          <h1 className="max-w-[13ch] text-[clamp(2.75rem,8vw,5.5rem)] leading-[1.02] font-bold tracking-[-0.04em]">
            Why we drew{" "}
            <span className="bg-linear-to-r from-[#2563eb] to-[#7c3aed] bg-clip-text whitespace-nowrap text-transparent">
              the line
            </span>
          </h1>
          <p className="max-w-[32rem] text-[17px] leading-relaxed text-[#52525b]">
            This part of the page is drawn in the default look on purpose. Keep
            scrolling.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="#story"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#2563eb] px-5 text-[15px] font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
            >
              Read the story
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M8 3v10M4 9l4 4 4-4" />
              </svg>
            </a>
            <Link
              href="/docs"
              className="inline-flex min-h-11 items-center rounded-xl border border-[#e4e4e7] bg-white/80 px-5 text-[15px] font-semibold text-[#18181b] shadow-[0_1px_2px_rgba(0,0,0,0.05)] backdrop-blur focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
            >
              Get started
            </Link>
          </div>
          <ul className="mt-2 grid w-full max-w-3xl grid-cols-3 gap-2.5 text-left md:mt-4 md:gap-5">
            {defaultCards.map((card) => (
              <li
                key={card.title}
                className="grid content-start gap-2.5 rounded-2xl border border-white bg-white/60 p-3 shadow-[0_8px_30px_rgba(24,24,27,0.08)] backdrop-blur md:gap-3 md:p-5"
              >
                <span className="grid size-9 place-items-center rounded-xl bg-linear-to-br from-[#eef2ff] to-[#ede9fe] text-[#4f46e5] md:size-11">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    className="size-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  >
                    {card.icon}
                  </svg>
                </span>
                <span className="text-[13px] leading-tight font-semibold md:text-base">
                  {card.title}
                </span>
                <span className="hidden text-sm leading-snug text-[#52525b] md:block">
                  {card.detail}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <div id="story" tabIndex={-1} className="outline-none">
          <DefaultPanel>
            <DefaultLine>
              I love building websites. One used to take me weeks.
            </DefaultLine>
          </DefaultPanel>

          <DefaultPanel>
            <DefaultLine>
              Then I built one with AI, and it took less than an hour. It felt
              like magic.
            </DefaultLine>
            <TimeExample />
          </DefaultPanel>

          <DefaultPanel>
            <DefaultLine>
              It kept feeling like magic until I noticed that my site looked
              like everyone else&apos;s magic site.
            </DefaultLine>
            <SameSitesExample />
          </DefaultPanel>

          <DefaultPanel>
            <DefaultLine>
              They all had the small pill above the headline, the two buttons
              side by side, and the three cards with an icon in a rounded
              square, because AI designs from what it has already seen.
            </DefaultLine>
            <PartsExample />
          </DefaultPanel>

          <DefaultPanel>
            <DefaultLine>
              This is that page. I have built it before, and maybe so have you.
            </DefaultLine>
          </DefaultPanel>

          <DefaultPanel>
            <DefaultLine>
              That hour didn&apos;t include the hard parts: making the site work
              with a keyboard, on a phone, quickly, for someone who has never
              seen it.
            </DefaultLine>
            <HardPartsExample />
          </DefaultPanel>

          <DefaultPanel>
            <DefaultLine>
              At work I did those by hand on top of the same kit as everyone
              else, on one project and then again on the next.
            </DefaultLine>
            <ByHandExample />
          </DefaultPanel>
        </div>
      </div>

      {/* The line: default above it, designed below it, on one screen. */}
      <section data-panel>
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

      {/* Below the line: the designed. */}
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
                    <dd
                      data-count
                      className="text-[clamp(3.5rem,8vw,6rem)] leading-none font-extrabold tracking-[-0.05em] tabular-nums"
                    >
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

      <section className="grid min-h-lvh content-center gap-10 border-t-2 border-sign-ink bg-line-yellow px-6 py-24 md:px-14">
        <p className="max-w-[20ch] text-[clamp(2.5rem,7vw,5.75rem)] leading-[0.95] font-extrabold tracking-[-0.04em]">
          If the top of this page looked like your last project, the rest is for
          you.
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
    </main>
  );
}
