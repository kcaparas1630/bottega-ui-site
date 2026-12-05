import Link from "next/link";
import { installedVersion } from "@/shared/package-facts";
import { componentsOf, familyHref, families } from "@/shared/site-map";

export function FamilyIndex() {
  return (
    <section
      aria-labelledby="components"
      className="grid gap-8 border-t-2 border-sign-ink pt-8"
    >
      <div className="grid gap-4">
        <h2
          id="components"
          className="text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-extrabold tracking-[-0.03em]"
        >
          What is in version {installedVersion()}
        </h2>
        <p className="max-w-[40rem] text-lg leading-relaxed font-medium text-timetable-grey">
          Each family has a page with every state live, how to use it, its props
          and what the keyboard does.
        </p>
      </div>
      <ul className="grid gap-x-12 md:grid-cols-2">
        {families.map((family) => (
          <li key={family.slug} className="border-b-2 border-disabled-fill">
            <Link
              href={familyHref(family.slug)}
              className="grid gap-1 rounded-control py-5"
            >
              <span className="text-lg font-extrabold underline decoration-2 underline-offset-4">
                {componentsOf(family)}
              </span>
              <span className="text-base font-medium text-timetable-grey">
                {family.detail}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
