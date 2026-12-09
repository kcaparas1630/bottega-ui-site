import Link from "next/link";
import { ForwardArrow } from "./forward-arrow";

export function GetStartedLink() {
  return (
    <Link
      href="/docs"
      className="group/start inline-flex min-h-12 items-center gap-2.5 rounded-control border-2 border-sign-ink bg-line-yellow px-[22px] text-base font-bold text-on-yellow transition-[background-color,translate] duration-(--motion-quick) ease-(--ease-settle) hover:bg-yellow-deep active:translate-y-px active:bg-sign-ink active:text-panel-white motion-reduce:transition-none"
    >
      Get started
      <ForwardArrow className="motion-safe:group-hover/start:translate-x-(--motion-arrow-depart)" />
    </Link>
  );
}
