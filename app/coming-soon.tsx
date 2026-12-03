import Link from "next/link";

export function ComingSoon({
  title,
  summary,
}: {
  title: string;
  summary: string;
}) {
  return (
    <main id="content" tabIndex={-1} className="outline-none px-3 pt-24 pb-6 md:px-6">
      <div className="grid min-h-[70dvh] content-center justify-items-start gap-6 rounded-panel bg-panel-white px-6 py-20 md:px-16">
        <h1 className="text-[clamp(3rem,7vw,6rem)] leading-[0.9] font-extrabold tracking-[-0.04em]">
          {title}
        </h1>
        <p className="max-w-[38rem] text-xl leading-relaxed font-medium text-timetable-grey">
          {summary}
        </p>
        <p className="text-base font-bold">This page is being written.</p>
        <Link
          href="/"
          className="text-base font-bold underline decoration-2 underline-offset-4"
        >
          Back to the home page
        </Link>
      </div>
    </main>
  );
}
