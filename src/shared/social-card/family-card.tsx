import { ImageResponse } from "next/og";
import { componentsOf, familyOf, type FamilySlug } from "@/shared/site-map";
import { cardSize, house, houseFonts } from "./house";
import { Stage, Wordmark } from "./stage";

export function familyCardAlt(slug: FamilySlug) {
  const family = familyOf(slug);

  return `bottega-ui: ${family.name}. ${componentsOf(family)}, every state, live.`;
}

export function familySocialCard(slug: FamilySlug) {
  const family = familyOf(slug);

  return new ImageResponse(
    <Stage>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          flex: 1,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 44 }}>
          <div
            style={{
              fontSize: 184,
              fontWeight: 800,
              lineHeight: 0.9,
              letterSpacing: "-0.04em",
            }}
          >
            {family.name}
          </div>
          <div
            style={{
              width: 176,
              height: 14,
              borderRadius: 9999,
              backgroundColor: house.lineYellow,
            }}
          />
          <div
            style={{
              fontSize: 40,
              fontWeight: 600,
              color: house.onInkSecondary,
            }}
          >
            {`${componentsOf(family)}: every state, live.`}
          </div>
        </div>
        <Wordmark />
      </div>
    </Stage>,
    { ...cardSize, fonts: houseFonts },
  );
}
