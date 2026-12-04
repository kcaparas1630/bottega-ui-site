import type { KeyRow } from "../model/family-content";

export function KeyboardTable({ rows }: { rows: readonly KeyRow[] }) {
  return (
    <table className="w-full max-w-[70ch] border-collapse text-left">
      <thead>
        <tr className="border-b-2 border-sign-ink text-[15px] font-bold">
          <th scope="col" className="w-40 py-3 pr-6">
            Key
          </th>
          <th scope="col" className="py-3">
            What it does
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr
            key={row.keys.join(" ")}
            className="border-b-2 border-disabled-fill align-top"
          >
            <th scope="row" className="py-4 pr-6 font-normal">
              <span className="flex flex-wrap gap-2">
                {row.keys.map((key) => (
                  <kbd
                    key={key}
                    className="rounded-tag bg-panel-white px-2 py-0.5 font-mono text-[15px] whitespace-nowrap text-sign-ink"
                  >
                    {key}
                  </kbd>
                ))}
              </span>
            </th>
            <td className="py-4 text-base leading-relaxed font-medium text-timetable-grey">
              {row.does}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
