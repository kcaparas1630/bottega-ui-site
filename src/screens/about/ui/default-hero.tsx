const focusOutline =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]";

const cards = [
  {
    title: "Weeks",
    detail: "What a site used to take me.",
    icon: (
      <>
        <rect x="3" y="4.5" width="14" height="12.5" rx="2" />
        <path d="M3 8.500h14M7 3v3M13 3v3" />
      </>
    ),
  },
  {
    title: "Under an hour",
    detail: "What it took with AI.",
    icon: <path d="M11 2 4 11h5l-1 7 7-9h-5l1-7Z" />,
  },
  {
    title: "The same",
    detail: "How it looked beside everyone else's.",
    icon: (
      <>
        <rect x="7" y="7" width="10" height="10" rx="2" />
        <path d="M13 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
      </>
    ),
  },
] as const;

function SparklePill() {
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-[#e4e4e7] bg-white/70 py-1.5 pr-3.5 pl-2.5 text-[13px] font-medium text-[#3f3f46] shadow-[0_1px_2px_rgba(0,0,0,0.05)] backdrop-blur">
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="size-4 text-[#6366f1]"
        fill="currentColor"
      >
        <path d="M8 1.500 9.400 6l4.600 1.500L9.400 9 8 13.500 6.600 9 2 7.500 6.600 6 8 1.500ZM13 1l.500 1.500L15 3l-1.500.500L13 5l-.500-1.500L11 3l1.500-.500L13 1Z" />
      </svg>
      About bottega-ui
    </p>
  );
}

function DownArrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M8 3v10M4 9l4 4 4-4" />
    </svg>
  );
}

function Card({ card }: { card: (typeof cards)[number] }) {
  return (
    <li className="grid content-start gap-2.5 rounded-2xl border border-white bg-white/60 p-3 shadow-[0_8px_30px_rgba(24,24,27,0.08)] backdrop-blur md:gap-3 md:p-5">
      <span className="grid size-9 place-items-center rounded-xl bg-linear-to-br from-[#eef2ff] to-[#ede9fe] text-[#4f46e5] md:size-11">
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
        >
          {card.icon}
        </svg>
      </span>
      <span className="text-[13px] leading-tight font-semibold md:text-base">
        {card.title}
      </span>
      <span className="hidden text-sm leading-snug text-[#52525b] md:block">
        {card.detail}
      </span>
    </li>
  );
}

export function DefaultHero() {
  return (
    <section className="default-panel grid min-h-[calc(100svh-72px)] content-center justify-items-center gap-6 px-6 py-12 text-center md:gap-8 md:px-14">
      <SparklePill />
      <h1 className="max-w-[13ch] text-[clamp(2.75rem,8vw,5.5rem)] leading-[1.02] font-bold tracking-[-0.04em]">
        Why we drew{" "}
        <span className="bg-linear-to-r from-[#2563eb] to-[#7c3aed] bg-clip-text whitespace-nowrap text-transparent">
          the line
        </span>
      </h1>
      <p className="max-w-[32rem] text-[17px] leading-relaxed text-[#52525b]">
        This part of the page is drawn in the default look on purpose. Keep
        scrolling.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <a
          href="#story"
          className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#2563eb] px-5 text-[15px] font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,0.35)] ${focusOutline}`}
        >
          Read the story
          <DownArrow />
        </a>
        <a
          href="#designed"
          className={`inline-flex min-h-11 items-center rounded-xl border border-[#e4e4e7] bg-white/80 px-5 text-[15px] font-semibold text-[#18181b] shadow-[0_1px_2px_rgba(0,0,0,0.05)] backdrop-blur ${focusOutline}`}
        >
          Skip to the designed half
        </a>
      </div>
      <ul className="mt-2 grid w-full max-w-3xl grid-cols-3 gap-2.5 text-left md:mt-4 md:gap-5">
        {cards.map((card) => (
          <Card key={card.title} card={card} />
        ))}
      </ul>
    </section>
  );
}
