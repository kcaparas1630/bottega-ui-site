import type { Metadata } from "next";
import { packageOnNpm, packageRepository } from "@/shared/site-map";
import { readReleases } from "../model/read-releases";
import { ReleasePart } from "./release-part";

export const changelogMetadata: Metadata = {
  title: "Changelog · bottega-ui",
  description:
    "Every release of bottega-ui and what changed in it, newest first.",
};

const outsideLink =
  "inline-flex min-h-11 items-center underline decoration-2 underline-offset-4";

export function ChangelogScreen() {
  const releases = readReleases();

  return (
    <main
      id="content"
      tabIndex={-1}
      className="px-6 pt-20 pb-32 outline-none md:px-[88px]"
    >
      <div className="grid max-w-6xl gap-16">
        <header className="grid max-w-[46rem] gap-6">
          <h1 className="text-[clamp(3rem,7vw,5.5rem)] leading-[0.9] font-extrabold tracking-[-0.04em]">
            Changelog
          </h1>
          <p className="text-xl leading-relaxed font-medium text-timetable-grey">
            Every release of bottega-ui, newest first. These are the
            package&apos;s own release notes, copied unchanged from its
            CHANGELOG.md. Each note names the commit that made the change.
          </p>
          <ul className="flex flex-wrap gap-x-8 gap-y-2 text-lg font-bold">
            <li>
              <a
                href={`${packageRepository}/blob/main/packages/ui/CHANGELOG.md`}
                className={outsideLink}
              >
                The changelog on GitHub
              </a>
            </li>
            <li>
              <a href={packageOnNpm} className={outsideLink}>
                bottega-ui on npm
              </a>
            </li>
          </ul>
        </header>

        {releases.map((release) => (
          <section
            key={release.version}
            aria-labelledby={`release-${release.version}`}
            className="grid gap-12 border-t-2 border-sign-ink pt-8"
          >
            <h2
              id={`release-${release.version}`}
              className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.92] font-extrabold tracking-[-0.04em]"
            >
              {release.version}
            </h2>
            {release.parts.map((part) => (
              <ReleasePart
                key={part.heading}
                version={release.version}
                part={part}
              />
            ))}
          </section>
        ))}
      </div>
    </main>
  );
}
