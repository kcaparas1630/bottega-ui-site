"use client";

// PROTOTYPE, throw away. Floating bar that flips ?variant= between the
// home page story variants. All variants render on the server; this only
// chooses which one shows, so the page stays static.
import { useEffect, useState } from "react";

const variants = [
  { key: "E", name: "Posters" },
  { key: "F", name: "Giants" },
  { key: "G", name: "Stage" },
  { key: "D", name: "Objects (round 1)" },
] as const;

type Key = (typeof variants)[number]["key"];

function fromUrl(): Key {
  const wanted = new URLSearchParams(window.location.search).get("variant");

  return variants.find((variant) => variant.key === wanted)?.key ?? "E";
}

export function PrototypeSwitcher() {
  const [current, setCurrent] = useState<Key>("E");

  useEffect(() => {
    setCurrent(fromUrl());
  }, []);

  useEffect(() => {
    document.documentElement.dataset.protoActive = current;
    const url = new URL(window.location.href);
    url.searchParams.set("variant", current);
    window.history.replaceState(null, "", url);
  }, [current]);

  const index = variants.findIndex((variant) => variant.key === current);
  const step = (by: number) => {
    setCurrent(variants[(index + by + variants.length) % variants.length].key);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest("input, textarea, [contenteditable], [role=combobox]"))
        return;
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
    };
  });

  return (
    <>
      <style>{`
        html:not([data-proto-active]) [data-proto]:not([data-proto="E"]),
        html[data-proto-active="D"] [data-proto]:not([data-proto="D"]),
        html[data-proto-active="E"] [data-proto]:not([data-proto="E"]),
        html[data-proto-active="F"] [data-proto]:not([data-proto="F"]),
        html[data-proto-active="G"] [data-proto]:not([data-proto="G"]) { display: none; }
      `}</style>
      <div
        data-prototype-bar
        className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full bg-[#ff2bd6] p-1.5 font-mono text-sm text-white shadow-[0_8px_24px_rgb(0_0_0/0.35)]"
      >
        <button
          type="button"
          aria-label="Previous variant"
          className="size-9 rounded-full hover:bg-black/20"
          onClick={() => {
            step(-1);
          }}
        >
          ←
        </button>
        <span className="min-w-60 text-center font-bold">
          PROTOTYPE {current} · {variants[index].name}
        </span>
        <button
          type="button"
          aria-label="Next variant"
          className="size-9 rounded-full hover:bg-black/20"
          onClick={() => {
            step(1);
          }}
        >
          →
        </button>
      </div>
    </>
  );
}
