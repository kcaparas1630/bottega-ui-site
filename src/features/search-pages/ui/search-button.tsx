export function SearchButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-keyshortcuts="Control+K Meta+K"
      className="ml-3 hidden h-11 min-w-11 items-center justify-center gap-3 rounded-tag border-2 border-panel-white/40 px-2.5 transition-colors duration-(--motion-quick) hover:border-panel-white focus-visible:focus-ring lg:inline-flex xl:pr-2 xl:pl-3"
      onClick={onClick}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        className="size-5 xl:hidden"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
      >
        <circle cx="8.5" cy="8.5" r="5.5" />
        <path d="m13 13 4.5 4.5" />
      </svg>
      <span className="sr-only xl:not-sr-only">Search</span>
      <kbd className="hidden rounded-tag bg-panel-white/15 px-1.5 py-0.5 font-sans text-sm text-panel-white/75 xl:inline">
        Ctrl K
      </kbd>
    </button>
  );
}
