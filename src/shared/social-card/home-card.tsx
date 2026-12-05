import { ImageResponse } from "next/og";
import { cardSize, house, houseFonts } from "./house";
import { Stage, Wordmark } from "./stage";

const switchWidth = 360;

function DrawnSwitch() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          width: switchWidth,
          height: switchWidth * 0.52,
          padding: switchWidth * 0.04,
          borderRadius: 9999,
          backgroundColor: house.lineYellow,
        }}
      >
        <div
          style={{
            width: switchWidth * 0.44,
            height: switchWidth * 0.44,
            borderRadius: 9999,
            backgroundColor: house.panelWhite,
          }}
        />
      </div>
      <div style={{ display: "flex", gap: 24, fontSize: 34, fontWeight: 800 }}>
        <span style={{ color: house.onInkOff }}>Default</span>
        <span>Designed</span>
      </div>
    </div>
  );
}

export const homeCardAlt =
  "bottega-ui: We draw the line. Between default and designed. A yellow switch flipped to Designed.";

export function homeSocialCard() {
  return new ImageResponse(
    <Stage>
      <div
        style={{
          display: "flex",
          flex: 1,
          alignItems: "center",
          justifyContent: "space-between",
          gap: 56,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            <div
              style={{
                fontSize: 124,
                fontWeight: 800,
                lineHeight: 0.9,
                letterSpacing: "-0.04em",
                width: 620,
              }}
            >
              We draw the line.
            </div>
            <div
              style={{
                fontSize: 40,
                fontWeight: 600,
                color: house.onInkSecondary,
              }}
            >
              Between default and designed.
            </div>
          </div>
          <Wordmark />
        </div>
        <DrawnSwitch />
      </div>
    </Stage>,
    { ...cardSize, fonts: houseFonts },
  );
}
