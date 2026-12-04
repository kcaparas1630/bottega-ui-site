"use client";

import { Switch } from "bottega-ui";
import { useState } from "react";
import { type NotificationKey, notifications } from "../model/shop-settings";
import { settingsHeading, settingsHelp } from "./settings-type";

export function NotificationSwitches() {
  const [enabled, setEnabled] = useState<Record<NotificationKey, boolean>>({
    orders: true,
    summary: false,
    news: false,
  });

  return (
    <section aria-labelledby="settings-notifications" className="grid gap-5">
      <div className="grid gap-1">
        <h3 id="settings-notifications" className={settingsHeading}>
          Notifications
        </h3>
        <p className={settingsHelp}>These take effect as you switch them.</p>
      </div>
      <div className="grid max-w-[34rem] gap-4">
        {notifications.map((notification) => (
          <Switch
            key={notification.key}
            label={notification.label}
            help={notification.help}
            checked={enabled[notification.key]}
            onCheckedChange={(on) => {
              setEnabled((previous) => ({
                ...previous,
                [notification.key]: on,
              }));
            }}
          />
        ))}
      </div>
    </section>
  );
}
