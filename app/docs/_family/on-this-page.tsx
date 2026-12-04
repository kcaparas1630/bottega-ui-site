"use client";

import { useEffect, useRef, useState } from "react";

type Entry = { id: string; label: string; level: 2 | 3 };

/**
 * A list of the page's sections, read from its h2 headings, with the
 * components each covers nested beneath, so a long family page can be
 * jumped through. The section being read is marked as current:
 * the last heading that has reached near the top of the screen. It renders
 * nothing until the page has been read, and nothing if there is little to
 * list.
 */
export function OnThisPage({
  variant = "disclosure",
}: {
  variant?: "disclosure" | "rail";
}) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [current, setCurrent] = useState("");
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Only this page's headings: a page visited before can stay in the
    // document, hidden, after client-side navigation.
    const page = anchor.current?.closest("[data-family-page]");
    if (!page) return;
    // The page's sections, and under them the components a section covers
    // when the page documents more than one, such as Field's TextInput,
    // Textarea and Select.
    const headings = [
      ...page.querySelectorAll<HTMLElement>("h2[id], h3[id][data-component]"),
    ];
    const listed = headings.map((heading) => ({
      id: heading.id,
      label: heading.textContent ?? "",
      level: heading.tagName === "H2" ? (2 as const) : (3 as const),
    }));
    // A section that covers one component lists no components: its own
    // heading already says where it is.
    const found = listed.filter((entry, index) => {
      if (entry.level === 2) return true;
      let start = index;
      while (start > 0 && listed[start - 1]?.level === 3) start--;
      let end = index;
      while (listed[end + 1]?.level === 3) end++;
      return end - start >= 1;
    });

    let frame = 0;
    const follow = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const line = Math.min(window.innerHeight / 3, 140);
        let reached = headings[0]?.id ?? "";
        for (const heading of headings) {
          if (heading.getBoundingClientRect().top <= line) reached = heading.id;
        }
        // At the very bottom the last section is current, however short.
        if (
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2
        ) {
          reached = headings.at(-1)?.id ?? reached;
        }
        setEntries(found);
        setCurrent(reached);
      });
    };
    follow();
    window.addEventListener("scroll", follow, { passive: true });
    window.addEventListener("resize", follow);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", follow);
      window.removeEventListener("resize", follow);
    };
  }, []);

  if (entries.length < 2) return <span ref={anchor} hidden />;

  const links = entries.map((entry) => (
    <li key={entry.id}>
      <a
        href={`#${entry.id}`}
        aria-current={entry.id === current ? "location" : undefined}
        className={`flex min-h-10 items-center rounded-control border-l-4 border-transparent text-timetable-grey hover:bg-panel-white hover:text-sign-ink focus-visible:focus-ring aria-[current=location]:border-sign-ink aria-[current=location]:text-sign-ink ${entry.level === 2 ? "px-3 text-base font-bold" : "pr-3 pl-7 text-[15px] font-medium"}`}
      >
        {entry.label}
      </a>
    </li>
  ));

  if (variant === "rail") {
    return (
      <nav aria-label="On this page" className="grid gap-2">
        <span ref={anchor} hidden />
        <p className="px-3 text-sm font-bold text-timetable-grey">
          On this page
        </p>
        <ul className="grid">{links}</ul>
      </nav>
    );
  }

  return (
    <details className="group rounded-panel border-2 border-sign-ink bg-panel-white">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-4 text-lg font-bold focus-visible:focus-ring [&::-webkit-details-marker]:hidden">
        On this page
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="size-4 transition-[rotate] duration-(--motion-quick) group-open:rotate-180 motion-reduce:transition-none"
        >
          <path
            d="M3 6l5 5 5-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      </summary>
      <ul className="grid border-t-2 border-sign-ink p-2">{links}</ul>
      <span ref={anchor} hidden />
    </details>
  );
}
