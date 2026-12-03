import Link from "next/link";

export function StartBuilding() {
  return (
    <Link
      href="/docs"
      className="group/start inline-flex min-h-12 items-center gap-2.5 rounded-control border-2 border-sign-ink bg-line-yellow px-[22px] text-base font-bold text-sign-ink transition-[background-color,translate] duration-(--motion-quick) ease-(--ease-settle) hover:bg-yellow-deep active:translate-y-px active:bg-sign-ink active:text-panel-white motion-reduce:transition-none"
    >
      Start building
      <svg
        className="size-[18px] transition-[translate] duration-(--motion-quick) ease-(--ease-settle) motion-safe:group-hover/start:translate-x-(--motion-arrow-depart)"
        viewBox="0 0 18 18"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M3 9h11.5M10 4.5 14.5 9 10 13.5"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
  );
}
