"use client";

import { Button } from "bottega-ui";
import { useState } from "react";
import { useDialog } from "@/shared/ui";
import {
  type ColourToken,
  houseSettings,
  type Settings,
} from "../model/settings";
import {
  changedTokens,
  overrideCss,
  previewProperties,
} from "../model/token-overrides";
import { CheckoutPreview } from "./checkout-preview";
import { CodeDialog } from "./code-dialog";
import { ColourControls } from "./colour-controls";
import { ComponentsPreview } from "./components-preview";
import { CornerAndMotionControls } from "./corner-and-motion-controls";
import { Tabs } from "./tabs";
import { TypeControls } from "./type-controls";

const views = [
  { id: "controls", label: "Controls" },
  { id: "preview", label: "Preview" },
] as const;

const controlTabs = [
  { id: "colours", label: "Colours" },
  { id: "type", label: "Type" },
  { id: "other", label: "Corners & motion" },
] as const;

const previewTabs = [
  { id: "components", label: "Components" },
  { id: "checkout", label: "Checkout" },
] as const;

type View = (typeof views)[number]["id"];
type ControlTab = (typeof controlTabs)[number]["id"];
type PreviewTab = (typeof previewTabs)[number]["id"];

const smallButton = "min-h-11 px-4 py-1 text-sm";

export function TokenEditor() {
  const [settings, setSettings] = useState<Settings>(houseSettings);
  const [resets, setResets] = useState(0);
  const [view, setView] = useState<View>("controls");
  const [controlTab, setControlTab] = useState<ControlTab>("colours");
  const [previewTab, setPreviewTab] = useState<PreviewTab>("components");
  const codeDialog = useDialog();
  const changed = changedTokens(settings).length > 0;

  const change = (update: Partial<Settings>) => {
    setSettings((now) => ({ ...now, ...update }));
  };

  const changeColour = (token: ColourToken, value: string) => {
    setSettings((now) => ({
      ...now,
      colours: { ...now.colours, [token]: value },
    }));
  };

  const reset = () => {
    setSettings(houseSettings);
    setResets((count) => count + 1);
  };

  return (
    <div className="lg:grid lg:h-[calc(100dvh-72px)] lg:grid-cols-[26rem_minmax(0,1fr)]">
      <h1 className="sr-only">Make it yours</h1>
      <div className="sticky top-0 z-20 border-b-2 border-sign-ink bg-stone-ground p-2 lg:hidden">
        <Tabs
          label="Show"
          tabs={views}
          selected={view}
          onSelect={setView}
          panel={view === "controls" ? "editor-controls" : "editor-preview"}
          className="grid grid-cols-2"
          tabClassName="min-h-11"
        />
      </div>

      <section
        id="editor-controls"
        aria-label="Controls"
        className={`${view === "controls" ? "flex" : "hidden"} min-h-0 flex-col border-sign-ink bg-panel-white lg:flex lg:border-r-2`}
      >
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b-2 border-sign-ink px-5 py-4">
          <p
            aria-hidden="true"
            className="text-2xl font-extrabold tracking-[-0.03em]"
          >
            Make it yours
          </p>
          <div className="flex gap-2">
            <Button className={smallButton} disabled={!changed} onClick={reset}>
              Reset
            </Button>
            <Button
              variant="primary"
              className={smallButton}
              onClick={codeDialog.open}
            >
              Get the CSS
            </Button>
          </div>
        </div>

        <div className="shrink-0 border-b-2 border-stone-ground bg-stone-ground/60 px-4 py-2">
          <Tabs
            label="Tokens"
            tabs={controlTabs}
            selected={controlTab}
            onSelect={setControlTab}
            panel="editor-tokens"
          />
        </div>

        <div
          id="editor-tokens"
          role="tabpanel"
          className="min-h-0 flex-1 px-5 pb-28 sm:pb-10 lg:overflow-y-auto"
        >
          <p className="pt-4 text-sm font-bold text-timetable-grey lg:hidden">
            Only the preview restyles. Your changes show on the Preview tab.
          </p>
          {controlTab === "colours" && (
            <ColourControls
              key={resets}
              colours={settings.colours}
              onChange={changeColour}
            />
          )}
          {controlTab === "type" && (
            <TypeControls
              typeface={settings.typeface}
              onChange={(typeface) => {
                change({ typeface });
              }}
            />
          )}
          {controlTab === "other" && (
            <CornerAndMotionControls
              corner={settings.corner}
              motion={settings.motion}
              onCornerChange={(corner) => {
                change({ corner });
              }}
              onMotionChange={(motion) => {
                change({ motion });
              }}
            />
          )}
        </div>
      </section>

      <section
        id="editor-preview"
        aria-label="Preview"
        className={`${view === "preview" ? "flex" : "hidden"} min-h-0 flex-col lg:flex`}
      >
        <div className="flex shrink-0 items-center justify-between gap-3 border-b-2 border-sign-ink bg-panel-white px-4 py-2">
          <Tabs
            label="Preview"
            tabs={previewTabs}
            selected={previewTab}
            onSelect={setPreviewTab}
            panel="editor-scene"
          />
          <p className="hidden text-sm font-bold text-timetable-grey md:block">
            Only the preview restyles
          </p>
        </div>
        <div
          id="editor-scene"
          role="tabpanel"
          aria-label="Preview"
          data-token-scope=""
          style={previewProperties(settings)}
          className="min-h-0 flex-1 bg-stone-ground p-4 pb-28 font-house text-sign-ink sm:pb-4 md:p-8 lg:overflow-y-auto"
        >
          <h2 className="sr-only">
            {previewTab === "components" ? "Components" : "Checkout"}
          </h2>
          {previewTab === "components" ? (
            <ComponentsPreview />
          ) : (
            <CheckoutPreview />
          )}
        </div>
      </section>

      <CodeDialog
        element={codeDialog.element}
        css={overrideCss(settings)}
        onClose={codeDialog.close}
      />
    </div>
  );
}
