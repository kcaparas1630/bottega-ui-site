import {
  readAccessibilityRecords,
  type ScreenReaderCheck,
  screenReaderChecksOf,
} from "@/shared/package-facts";
import {
  type AccessibilityRow,
  accessibilityRows,
} from "../model/accessibility-rows";
import { PageSection } from "./page-section";

const groupHeading = "scroll-mt-6 text-2xl leading-tight font-extrabold";
const headCell = "py-3 pr-6";
const bodyCell = "py-4 pr-6 align-top";

function AutomaticTable({ rows }: { rows: readonly AccessibilityRow[] }) {
  return (
    <div
      role="region"
      aria-labelledby="accessibility-automatic"
      tabIndex={0}
      className="overflow-x-auto rounded-control focus-visible:focus-ring"
    >
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b-2 border-sign-ink text-[15px] font-bold">
            <th scope="col" className={`w-2/5 md:w-72 ${headCell}`}>
              Criterion
            </th>
            <th scope="col" className="py-3">
              Checked by
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.criterion.id}
              className="border-b-2 border-disabled-fill"
            >
              <th scope="row" className={`${bodyCell} font-bold`}>
                {row.criterion.id}{" "}
                <span className="font-medium">{row.criterion.name}</span>
              </th>
              <td className="grid gap-3 py-4 text-base leading-relaxed font-medium text-timetable-grey">
                {row.scanned && <p>Accessibility scan of every state</p>}
                {row.keyboardTests.length > 0 && (
                  <div className="grid gap-2">
                    <p className="font-bold text-sign-ink">Keyboard tests</p>
                    <ul className="grid gap-2">
                      {row.keyboardTests.map((test) => (
                        <li key={test}>{test}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function HandChecks({ checks }: { checks: readonly ScreenReaderCheck[] }) {
  if (checks.length === 0) {
    return (
      <p className="text-lg leading-relaxed font-medium text-timetable-grey">
        Not yet tested.
      </p>
    );
  }

  return (
    <div
      role="region"
      aria-labelledby="accessibility-by-hand"
      tabIndex={0}
      className="overflow-x-auto rounded-control focus-visible:focus-ring"
    >
      <table className="w-full min-w-[36rem] border-collapse text-left">
        <thead>
          <tr className="border-b-2 border-sign-ink text-[15px] font-bold">
            {["Screen reader", "Browser", "Date", "Version", "Outcome"].map(
              (heading) => (
                <th key={heading} scope="col" className={headCell}>
                  {heading}
                </th>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {checks.map((check) => (
            <tr
              key={`${check.screenReader} ${check.browser} ${check.date}`}
              className="border-b-2 border-disabled-fill text-base font-medium"
            >
              <th scope="row" className={`${bodyCell} font-bold`}>
                {check.screenReader}
              </th>
              <td className={bodyCell}>{check.browser}</td>
              <td className={bodyCell}>{check.date}</td>
              <td className={bodyCell}>{check.version}</td>
              <td className="py-4 align-top">{check.outcome}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AccessibilitySection({ slug }: { slug: string }) {
  const rows = accessibilityRows(readAccessibilityRecords(slug));

  return (
    <PageSection id="accessibility" heading="Accessibility">
      <div className="grid gap-4">
        <h3 id="accessibility-automatic" className={groupHeading}>
          Tested automatically
        </h3>
        <AutomaticTable rows={rows} />
      </div>
      <div className="grid gap-4">
        <h3 id="accessibility-by-hand" className={groupHeading}>
          Checked by hand
        </h3>
        <HandChecks checks={screenReaderChecksOf(slug)} />
      </div>
    </PageSection>
  );
}
