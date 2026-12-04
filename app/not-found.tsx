import type { Metadata } from "next";
import Link from "next/link";
import { StartBuilding } from "./_home/start-building";

export const metadata: Metadata = {
  title: "Page not found · bottega-ui",
};

/** A missing page, drawn in the house look with a way back in. */
export default function NotFound() {
  return (
    <main
      id="content"
      tabIndex={-1}
      className="grid min-h-[calc(100svh-72px)] content-center gap-10 bg-sign-ink px-6 py-20 text-panel-white outline-none md:px-[88px]"
    >
      <p className="text-lg font-bold text-panel-white/75">404</p>
      <h1 className="max-w-[12ch] text-[clamp(3rem,9vw,7rem)] leading-[0.9] font-extrabold tracking-[-0.04em] text-balance">
        This page is off the line.
      </h1>
      <p className="max-w-[36rem] text-xl leading-relaxed font-medium text-panel-white/75">
        The link may be old, or the page moved. Everything else is still where
        it was.
      </p>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <StartBuilding />
        <Link
          href="/"
          className="inline-flex min-h-11 items-center text-lg font-bold underline decoration-2 underline-offset-4"
        >
          Back to the home page
        </Link>
      </div>
    </main>
  );
}
