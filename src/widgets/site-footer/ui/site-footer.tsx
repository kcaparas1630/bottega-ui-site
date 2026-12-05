import { packageOnNpm, packageRepository } from "@/shared/site-map";

const links = [
  { href: packageRepository, label: "GitHub" },
  { href: packageOnNpm, label: "npm" },
  { href: "/changelog", label: "Changelog" },
  { href: "/llms.txt", label: "llms.txt" },
];

export function SiteFooter() {
  return (
    <footer className="bg-sign-ink px-9 pb-28 text-panel-white md:px-[88px] lg:pb-12">
      <div className="border-t-2 border-panel-white/15 pt-12">
        <div className="flex flex-wrap items-end justify-between gap-10">
          <div className="grid gap-3">
            <p className="text-[clamp(2rem,4vw,3.25rem)] leading-none font-extrabold tracking-[-0.035em]">
              bottega-ui
            </p>
            <p className="text-base font-medium text-panel-white/70">
              Made in the bottega. We draw the line between default and
              designed.
            </p>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-1 text-base font-bold">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center text-panel-white/75 underline-offset-4 transition-colors duration-(--motion-quick) hover:text-panel-white hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
