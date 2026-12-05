"use client";

import { Button, Field, Select, TextInput, Textarea } from "bottega-ui";
import { type SubmitEvent, useRef, useState } from "react";
import { useFocusFirstInvalid } from "@/shared/forms";
import { usePretendWork } from "@/shared/pretend-work";
import {
  descriptionLimit,
  firstShopDetails,
  type ShopDetails,
  shopDetailsProblems,
  timeZones,
} from "../model/shop-settings";
import { hasProblems } from "../model/has-problems";
import { settingsHeading } from "./settings-type";

const savingTakes = 1200;

export function ShopDetailsForm() {
  const [details, setDetails] = useState(firstShopDetails);
  const [timeZone, setTimeZone] = useState<string | null>("Europe/London");
  const [submitted, setSubmitted] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const focusFirstInvalid = useFocusFirstInvalid(form);
  const saving = usePretendWork(savingTakes);

  const problems = shopDetailsProblems(details);
  const shown: Partial<typeof problems> = submitted ? problems : {};

  const edit = (change: Partial<ShopDetails>) => {
    saving.reset();
    setDetails((previous) => ({ ...previous, ...change }));
  };

  const save = (event: SubmitEvent) => {
    event.preventDefault();

    if (saving.working) return;

    saving.reset();
    setSubmitted(true);

    if (hasProblems(problems)) {
      focusFirstInvalid();

      return;
    }

    saving.start();
  };

  return (
    <form
      ref={form}
      noValidate
      aria-labelledby="settings-shop"
      className="grid gap-5 border-t-2 border-disabled-fill pt-8"
      onSubmit={save}
    >
      <h3 id="settings-shop" className={settingsHeading}>
        Shop details
      </h3>
      <div className="grid gap-x-5 md:grid-cols-2">
        <Field label="Shop name" error={shown.shopName}>
          <TextInput
            value={details.shopName}
            onChange={(event) => {
              edit({ shopName: event.target.value });
            }}
          />
        </Field>
        <Field
          label="Contact email"
          help="Shown on receipts"
          error={shown.contact}
        >
          <TextInput
            type="email"
            value={details.contact}
            onChange={(event) => {
              edit({ contact: event.target.value });
            }}
          />
        </Field>
        <Field label="Time zone" help="Sets when the weekly summary arrives">
          <Select
            options={timeZones}
            value={timeZone}
            onValueChange={(zone) => {
              saving.reset();
              setTimeZone(zone);
            }}
          />
        </Field>
      </div>
      <Field
        label="Shop description"
        help="Shown under the shop name in search results"
        error={shown.description}
      >
        <Textarea
          characterLimit={descriptionLimit}
          value={details.description}
          onChange={(event) => {
            edit({ description: event.target.value });
          }}
        />
      </Field>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <Button type="submit" variant="primary" loading={saving.working}>
          {saving.working ? "Saving changes" : "Save changes"}
        </Button>
        <p role="status" className="text-base font-bold text-timetable-grey">
          {saving.progress === "finished"
            ? "Saved. It is a demo, so nothing left this page."
            : ""}
        </p>
      </div>
    </form>
  );
}
