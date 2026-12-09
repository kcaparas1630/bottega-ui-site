import { CopyCommand } from "@/features/copy-command";
import { TeachAgentButton } from "@/features/teach-agent";
import { GetStartedLink } from "@/shared/ui";

export function InstallActions({ tone }: { tone: "stone" | "ink" }) {
  return (
    <div className="flex flex-wrap items-start gap-3.5">
      <GetStartedLink />
      <div className="hidden sm:block">
        <CopyCommand
          command="npm install bottega-ui"
          label="the install command"
          tone={tone}
        />
      </div>
      <TeachAgentButton tone={tone} />
    </div>
  );
}
