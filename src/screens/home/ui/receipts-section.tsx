import { readReceipts } from "../model/receipts";
import { ReceiptFigure } from "./receipt-figure";

const testsOnGitHub =
  "https://github.com/kcaparas1630/bottega-ui/tree/main/packages/ui/src/primitives";

export function ReceiptsSection({
  receipts,
}: {
  receipts: ReturnType<typeof readReceipts>;
}) {
  return (
    <section
      data-sweep
      aria-labelledby="receipts"
      className="bg-line-yellow px-9 py-12 md:px-[88px] md:py-14"
    >
      <div className="grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div className="grid content-start gap-5">
          <h2
            data-reveal-item
            id="receipts"
            className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.92] font-extrabold tracking-[-0.04em] text-balance"
          >
            The numbers for version {receipts.version}
          </h2>
          <p data-reveal-item className="text-lg leading-relaxed font-bold">
            It is installed from npm, so one update brings a fix to every app
            that uses it.
          </p>
          <a
            href={testsOnGitHub}
            className="inline-flex min-h-11 w-fit items-center text-lg font-bold underline decoration-2 underline-offset-4"
          >
            Read the tests on GitHub
          </a>
        </div>

        <dl className="grid grid-cols-2 gap-x-5 gap-y-6 lg:gap-x-8">
          {receipts.rows.map((row) => (
            <div
              data-reveal-item
              key={row.title}
              className="grid content-start gap-3 border-t-2 border-sign-ink pt-5"
            >
              <dt className="grid gap-2">
                <span className="text-[clamp(4rem,7vw,6rem)] leading-[0.85] font-extrabold tracking-[-0.04em] tabular-nums">
                  <ReceiptFigure figure={row.figure} />
                </span>
                <span className="text-lg leading-snug font-extrabold">
                  {row.title}
                </span>
              </dt>
              <dd className="text-base leading-relaxed font-medium text-sign-ink/80">
                {row.detail}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
