import { CopyCommand } from "@/features/copy-command";
import { GetStartedLink } from "@/shared/ui";

export function InstallActions({ tone }: { tone: "stone" | "ink" }) {
  return (
    <div className="flex flex-wrap items-center gap-3.5">
      <GetStartedLink />
      <CopyCommand
        command="npm install bottega-ui"
        label="the install command"
        tone={tone}
      />
    </div>
  );
}
