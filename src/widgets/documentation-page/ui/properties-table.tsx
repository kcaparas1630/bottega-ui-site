import type { ComponentProperties } from "../model/family-content";

export function PropertiesTable({
  component,
  props,
  note,
}: ComponentProperties) {
  const id = `props-${component.toLowerCase()}`;

  return (
    <div className="grid gap-4">
      <h3
        id={id}
        data-component
        className="scroll-mt-6 text-2xl leading-tight font-extrabold"
      >
        {component}
      </h3>
      {note && (
        <p className="max-w-[62ch] text-lg leading-relaxed font-medium text-timetable-grey">
          {note}
        </p>
      )}
      <div
        role="region"
        aria-labelledby={id}
        tabIndex={0}
        className="overflow-x-auto rounded-control focus-visible:focus-ring"
      >
        <table className="w-full min-w-[40rem] border-collapse text-left">
          <thead>
            <tr className="border-b-2 border-sign-ink text-[15px] font-bold">
              <th scope="col" className="py-3 pr-6">
                Name
              </th>
              <th scope="col" className="py-3 pr-6">
                Type
              </th>
              <th scope="col" className="py-3">
                What it does
              </th>
            </tr>
          </thead>
          <tbody>
            {props.map((property) => (
              <tr
                key={property.name}
                className="border-b-2 border-disabled-fill align-top"
              >
                <th
                  scope="row"
                  className="py-4 pr-6 font-mono text-[15px] font-normal whitespace-nowrap text-sign-ink"
                >
                  {property.name}
                </th>
                <td className="max-w-[16rem] py-4 pr-6 font-mono text-[15px] break-words text-sign-ink">
                  {property.type}
                </td>
                <td className="py-4 text-base leading-relaxed font-medium text-timetable-grey">
                  {property.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
