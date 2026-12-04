import { readReceipts } from "../model/receipts";
import { ReceiptFigure } from "./receipt-figure";
import { sectionHeading } from "./type-scale";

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
      className="bg-line-yellow px-9 py-28 md:px-[88px]"
    >
      <div className="grid max-w-6xl gap-16">
        <div className="grid max-w-[44rem] gap-5">
          <h2 data-reveal-item id="receipts" className={sectionHeading}>
            Receipts, not reviews.
          </h2>
          <p
            data-reveal-item
            className="text-xl leading-relaxed font-medium text-sign-ink/80"
          >
            No testimonials, no logos. These are the numbers for version{" "}
            {receipts.version}, from the package&apos;s own checks, and anyone
            can run them.
          </p>
        </div>

        <dl className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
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

        <a
          href={testsOnGitHub}
          className="inline-flex min-h-11 w-fit items-center text-lg font-bold underline decoration-2 underline-offset-4"
        >
          Read the tests on GitHub
        </a>
      </div>
    </section>
  );
}
