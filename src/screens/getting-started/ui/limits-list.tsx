import { limits } from "@/shared/package-facts";

export function LimitsList() {
  return (
    <section aria-labelledby="limits" className="grid max-w-[46rem] gap-4">
      <h2
        id="limits"
        className="text-[clamp(1.5rem,2.5vw,2rem)] leading-tight font-extrabold tracking-[-0.03em]"
      >
        What it does not do
      </h2>
      <ul className="grid gap-3 text-lg leading-relaxed font-medium text-timetable-grey">
        {limits.map((limit) => (
          <li key={limit.title}>
            <strong className="font-extrabold text-sign-ink">
              {limit.title}.
            </strong>{" "}
            {limit.detail}
          </li>
        ))}
      </ul>
    </section>
  );
}
