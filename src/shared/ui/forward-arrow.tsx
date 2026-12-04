export function ForwardArrow({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className={`size-[18px] transition-[translate] duration-(--motion-quick) ease-(--ease-settle) motion-reduce:transition-none ${className}`}
    >
      <path
        d="M3 9h11.5M10 4.5 14.5 9 10 13.5"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
