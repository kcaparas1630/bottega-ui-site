/** Code to read and copy by hand, on ink. Scrolls sideways, and so takes focus. */
export function CodeBlock({ code, label }: { code: string; label: string }) {
  return (
    <pre
      tabIndex={0}
      role="region"
      aria-label={label}
      className="overflow-x-auto rounded-panel bg-sign-ink p-6 font-mono text-[15px] leading-7 text-panel-white focus-visible:focus-ring md:p-8"
    >
      <code>{code}</code>
    </pre>
  );
}
