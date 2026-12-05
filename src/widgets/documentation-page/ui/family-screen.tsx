import { familyHref, familyOf } from "@/shared/site-map";
import { CodeBlock } from "@/shared/ui";
import { AccessibilitySection } from "./accessibility-section";
import { DocumentationPager } from "./documentation-pager";
import { PageWithOutline } from "./page-with-outline";
import type { FamilyContent } from "../model/family-content";
import { PageSection } from "./page-section";
import { KeyboardTable } from "./keyboard-table";
import { Prose, TryIt } from "./prose";
import { PropertiesTable } from "./properties-table";

function FamilyHeader({ content }: { content: FamilyContent }) {
  return (
    <>
      <h1 className="text-[clamp(3rem,7vw,5.5rem)] leading-[0.9] font-extrabold tracking-[-0.04em]">
        {familyOf(content.slug).name}
      </h1>
      <div className="grid max-w-[54ch] gap-4 text-xl leading-relaxed font-medium text-timetable-grey">
        {content.intro}
      </div>
    </>
  );
}

export function FamilyScreen({ content }: { content: FamilyContent }) {
  const { usage, keyboard } = content;

  return (
    <PageWithOutline header={<FamilyHeader content={content} />}>
      <PageSection id="states" heading="Every state">
        <TryIt>{content.tryIt}</TryIt>
        {content.states}
      </PageSection>

      <PageSection id="usage" heading="Use it">
        <Prose>{usage.prose}</Prose>
        <CodeBlock code={usage.code} label={usage.label} />
      </PageSection>

      <PageSection id="props" heading="Props">
        {content.props.map((component) => (
          <PropertiesTable key={component.component} {...component} />
        ))}
      </PageSection>

      <PageSection id="keyboard" heading="Keyboard">
        {keyboard.prose && <Prose>{keyboard.prose}</Prose>}
        {keyboard.rows && <KeyboardTable rows={keyboard.rows} />}
      </PageSection>

      <AccessibilitySection slug={content.slug} />

      <DocumentationPager href={familyHref(content.slug)} />
    </PageWithOutline>
  );
}
