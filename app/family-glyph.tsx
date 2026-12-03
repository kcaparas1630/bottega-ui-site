import type { FamilySlug } from "./docs/families";

const drawings: Record<FamilySlug, React.ReactNode> = {
  button: (
    <>
      <rect x="5" y="13" width="30" height="14" rx="3" fill="currentColor" />
      <path
        d="M22 20h7m-3-3 3 3-3 3"
        stroke="var(--color-line-yellow)"
        strokeWidth="2"
        fill="none"
      />
    </>
  ),
  field: (
    <>
      <path d="M6 10h12" stroke="currentColor" strokeWidth="2" />
      <rect
        x="6"
        y="15"
        width="28"
        height="14"
        rx="2"
        fill="var(--color-panel-white)"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M11 19v6" stroke="currentColor" strokeWidth="2" />
    </>
  ),
  checkbox: (
    <>
      <rect
        x="10"
        y="10"
        width="20"
        height="20"
        rx="3"
        fill="var(--color-line-yellow)"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="m15 20 4 4 7-8"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="none"
      />
    </>
  ),
  "radio-group": (
    <>
      <circle
        cx="13"
        cy="20"
        r="7"
        fill="var(--color-panel-white)"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="13" cy="20" r="3" fill="currentColor" />
      <circle
        cx="29"
        cy="20"
        r="7"
        fill="var(--color-panel-white)"
        stroke="currentColor"
        strokeWidth="2"
      />
    </>
  ),
  switch: (
    <>
      <rect
        x="5"
        y="12"
        width="30"
        height="16"
        rx="8"
        fill="var(--color-line-yellow)"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle
        cx="27"
        cy="20"
        r="5"
        fill="var(--color-panel-white)"
        stroke="currentColor"
        strokeWidth="2"
      />
    </>
  ),
  stepper: (
    <>
      <path d="M8 20h24" stroke="currentColor" strokeWidth="2" />
      <circle cx="8" cy="20" r="4" fill="currentColor" />
      <circle
        cx="20"
        cy="20"
        r="4"
        fill="var(--color-line-yellow)"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle
        cx="32"
        cy="20"
        r="4"
        fill="var(--color-panel-white)"
        stroke="currentColor"
        strokeWidth="2"
      />
    </>
  ),
  list: (
    <path
      d="M6 12h28M6 20h28M6 28h28"
      stroke="currentColor"
      strokeWidth="2"
    />
  ),
  carousel: (
    <>
      <rect
        x="11"
        y="10"
        width="18"
        height="20"
        rx="2"
        fill="var(--color-line-yellow)"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M4 13v14M36 13v14"
        stroke="currentColor"
        strokeWidth="2"
      />
    </>
  ),
};

/** A small drawing of a component family, for lists that link to its page. */
export function FamilyGlyph({ slug }: { slug: FamilySlug }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      className="size-12 shrink-0 rounded-control bg-stone-ground"
    >
      {drawings[slug]}
    </svg>
  );
}
