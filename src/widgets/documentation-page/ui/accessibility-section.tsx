import {
  type HandCheck,
  handChecksOf,
  readAccessibilityRecords,
  type ScreenReaderCheck,
} from "@/shared/package-facts";
import type { FamilySlug } from "@/shared/site-map";
import {
  type AccessibilityRow,
  accessibilityLabels as labels,
  accessibilityRows,
  asSentence,
  untestedCriteria,
} from "../model/accessibility-rows";
import { PageSection } from "./page-section";

const groupHeading = "scroll-mt-6 text-2xl leading-tight font-extrabold";
const quiet = "text-lg leading-relaxed font-medium text-timetable-grey";
const headCell = "py-3 pr-6";
const bodyCell = "py-4 pr-6 align-top";

function Group({
  id,
  heading,
  children,
}: {
  id: string;
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-4">
      <h3 id={id} className={groupHeading}>
        {heading}
      </h3>
      {children}
    </div>
  );
}

function ScrollingTable({
  labelledBy,
  columns,
  children,
}: {
  labelledBy: string;
  columns: readonly string[];
  children: React.ReactNode;
}) {
  return (
    <div
      role="region"
      aria-labelledby={labelledBy}
      tabIndex={0}
      className="overflow-x-auto rounded-control focus-visible:focus-ring"
    >
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b-2 border-sign-ink text-[15px] font-bold">
            {columns.map((column, index) => (
              <th
                key={column}
                scope="col"
                className={index === 0 ? `w-2/5 md:w-72 ${headCell}` : headCell}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

function AutomaticRow({ row }: { row: AccessibilityRow }) {
  return (
    <tr className="border-b-2 border-disabled-fill">
      <th scope="row" className={`${bodyCell} font-bold`}>
        {row.criterion.id}{" "}
        <span className="font-medium">{row.criterion.name}</span>
      </th>
      <td className="py-4 align-top">
        <div className="grid gap-3 text-base leading-relaxed font-medium text-timetable-grey">
          {row.scanned && <p>{labels.scan}</p>}
          {row.keyboardTests.length > 0 && (
            <div className="grid gap-2">
              <p className="font-bold text-sign-ink">{labels.keyboardTests}</p>
              <ul className="grid gap-2">
                {row.keyboardTests.map((test) => (
                  <li key={test}>{asSentence(test)}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </td>
    </tr>
  );
}

function HandRow({ check }: { check: HandCheck }) {
  return (
    <tr className="border-b-2 border-disabled-fill text-base font-medium">
      <th scope="row" className={`${bodyCell} font-bold`}>
        {check.criterion}
      </th>
      <td className={bodyCell}>{check.date}</td>
      <td className={bodyCell}>{check.version}</td>
      <td className="py-4 align-top">{check.outcome}</td>
    </tr>
  );
}

function ScreenReaderRow({ check }: { check: ScreenReaderCheck }) {
  return (
    <tr className="border-b-2 border-disabled-fill text-base font-medium">
      <th scope="row" className={`${bodyCell} font-bold`}>
        {check.screenReader}
      </th>
      <td className={bodyCell}>{check.browser}</td>
      <td className={bodyCell}>{check.date}</td>
      <td className={bodyCell}>{check.version}</td>
      <td className="py-4 align-top">{check.outcome}</td>
    </tr>
  );
}

export function AccessibilitySection({ slug }: { slug: FamilySlug }) {
  const rows = accessibilityRows(readAccessibilityRecords(slug));
  const hand = handChecksOf(slug);
  const untested = untestedCriteria(
    rows,
    hand.criteria.map((check) => check.criterion),
  );

  return (
    <PageSection id="accessibility" heading="Accessibility">
      <Group id="accessibility-automatic" heading={labels.automatic}>
        <ScrollingTable
          labelledBy="accessibility-automatic"
          columns={["Criterion", "Checked by"]}
        >
          {rows.map((row) => (
            <AutomaticRow key={row.criterion.id} row={row} />
          ))}
        </ScrollingTable>
      </Group>

      <Group id="accessibility-by-hand" heading={labels.byHand}>
        {hand.criteria.length === 0 ? (
          <p className={quiet}>{labels.none}</p>
        ) : (
          <ScrollingTable
            labelledBy="accessibility-by-hand"
            columns={labels.handColumns}
          >
            {hand.criteria.map((check) => (
              <HandRow key={`${check.criterion} ${check.date}`} check={check} />
            ))}
          </ScrollingTable>
        )}
      </Group>

      <Group id="accessibility-screen-readers" heading={labels.screenReaders}>
        {hand.needsScreenReaderPass && (
          <p className="text-lg leading-relaxed font-bold">
            {labels.needsScreenReaderPass}
          </p>
        )}
        {hand.screenReaders.length === 0 ? (
          <p className={quiet}>{labels.none}</p>
        ) : (
          <ScrollingTable
            labelledBy="accessibility-screen-readers"
            columns={labels.screenReaderColumns}
          >
            {hand.screenReaders.map((check) => (
              <ScreenReaderRow
                key={`${check.screenReader} ${check.browser} ${check.date}`}
                check={check}
              />
            ))}
          </ScrollingTable>
        )}
      </Group>

      <Group id="accessibility-untested" heading={labels.untested}>
        <details className="group">
          <summary className="w-fit cursor-pointer rounded-control text-lg font-bold focus-visible:focus-ring">
            {untested.length} of {untested.length + rows.length} WCAG 2.2 A and
            AA criteria
          </summary>
          <ul className="mt-4 grid gap-1 text-base leading-relaxed font-medium text-timetable-grey sm:grid-cols-2">
            {untested.map((criterion) => (
              <li key={criterion.id}>
                <span className="font-bold text-sign-ink">{criterion.id}</span>{" "}
                {criterion.name}
              </li>
            ))}
          </ul>
        </details>
      </Group>
    </PageSection>
  );
}
