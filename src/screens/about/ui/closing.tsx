import Link from "next/link";
import { packageRepository } from "@/shared/site-map";

export function Closing() {
  return (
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
          href={packageRepository}
          className="text-base font-bold underline decoration-2 underline-offset-4"
        >
          Read the source on GitHub
        </a>
      </div>
    </section>
  );
}
