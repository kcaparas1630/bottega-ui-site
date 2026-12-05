"use client";

import { Button, Checkbox } from "bottega-ui";
import { useState } from "react";
import { usePretendWork } from "@/shared/pretend-work";
import { settingsHeading, settingsHelp } from "./settings-type";

const deletingTakes = 1200;

export function DeleteShop() {
  const [understood, setUnderstood] = useState(false);
  const [askedToDelete, setAskedToDelete] = useState(false);
  const deleting = usePretendWork(deletingTakes);

  const askToDelete = () => {
    if (deleting.working) return;

    setAskedToDelete(true);
    deleting.reset();

    if (understood) deleting.start();
  };

  return (
    <section
      aria-labelledby="settings-delete"
      className="grid justify-items-start gap-5 border-t-2 border-disabled-fill pt-8"
    >
      <div className="grid gap-1">
        <h3 id="settings-delete" className={settingsHeading}>
          Delete the shop
        </h3>
        <p className={`max-w-[34rem] ${settingsHelp}`}>
          Deletes every product, order and customer record. It cannot be undone.
        </p>
      </div>
      <Checkbox
        label="I understand that this cannot be undone"
        checked={understood}
        error={
          askedToDelete && !understood
            ? "Tick this to delete the shop"
            : undefined
        }
        onCheckedChange={(on) => {
          setUnderstood(on);
          deleting.reset();
        }}
      />
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <Button
          variant="destructive"
          loading={deleting.working}
          onClick={askToDelete}
        >
          {deleting.working ? "Deleting shop" : "Delete shop"}
        </Button>
        <p role="status" className="text-base font-bold text-timetable-grey">
          {deleting.progress === "finished"
            ? "It is a demo, so nothing was deleted."
            : ""}
        </p>
      </div>
    </section>
  );
}
