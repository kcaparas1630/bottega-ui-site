"use client";

import {
  Button,
  Checkbox,
  Field,
  Select,
  Switch,
  TextInput,
  Textarea,
} from "bottega-ui";
import { isEmail } from "../_shared/is-email";
import { useEffect, useRef, useState } from "react";

const descriptionLimit = 160;

const timeZones = [
  { value: "Europe/London", label: "London" },
  { value: "Europe/Lisbon", label: "Lisbon" },
  { value: "Europe/Madrid", label: "Madrid" },
  { value: "Europe/Berlin", label: "Berlin" },
];

const notifications = [
  {
    key: "orders",
    label: "Email me about new orders",
    help: "One email for each order, as it arrives",
  },
  {
    key: "summary",
    label: "Weekly summary",
    help: "Sales and stock levels, every Monday morning",
  },
  {
    key: "news",
    label: "News about the shop software",
    help: "About once a month",
  },
] as const;

type NotificationKey = (typeof notifications)[number]["key"];

/** Shop settings: switches that apply at once, a form that saves, and a delete that asks first. */
export default function SettingsForm() {
  const [shopName, setShopName] = useState("Example Stationery");
  const [contact, setContact] = useState("hello@example.com");
  const [description, setDescription] = useState(
    "Notebooks, pens and folders, packed by hand and posted from Bristol.",
  );
  const [timeZone, setTimeZone] = useState<string | null>("Europe/London");
  const [enabled, setEnabled] = useState<Record<NotificationKey, boolean>>({
    orders: true,
    summary: false,
    news: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [understood, setUnderstood] = useState(false);
  const [askedToDelete, setAskedToDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleted, setDeleted] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  const errors = {
    shopName: shopName.trim() ? undefined : "Add the name customers see",
    contact: isEmail(contact)
      ? undefined
      : "Add the full address, like name@example.com",
    description:
      description.length > descriptionLimit
        ? `Keep it to ${String(descriptionLimit)} characters`
        : undefined,
  };
  const shown: Partial<typeof errors> = submitted ? errors : {};

  useEffect(() => {
    if (attempt === 0) return;
    form.current
      ?.querySelector<HTMLElement>('[aria-invalid="true"]')
      ?.focus();
  }, [attempt]);

  useEffect(() => {
    if (!saving) return;
    const done = window.setTimeout(() => {
      setSaving(false);
      setSaved(true);
    }, 1200);
    return () => {
      window.clearTimeout(done);
    };
  }, [saving]);

  useEffect(() => {
    if (!deleting) return;
    const done = window.setTimeout(() => {
      setDeleting(false);
      setDeleted(true);
    }, 1200);
    return () => {
      window.clearTimeout(done);
    };
  }, [deleting]);

  const sectionHeading = "text-2xl font-extrabold tracking-[-0.02em]";
  const sectionHelp =
    "text-base leading-relaxed font-medium text-timetable-grey";

  return (
    <div className="grid gap-12">
      <section aria-labelledby="settings-notifications" className="grid gap-5">
        <div className="grid gap-1">
          <h3 id="settings-notifications" className={sectionHeading}>
            Notifications
          </h3>
          <p className={sectionHelp}>These take effect as you switch them.</p>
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

      <form
        ref={form}
        noValidate
        aria-labelledby="settings-shop"
        className="grid gap-5 border-t-2 border-disabled-fill pt-8"
        onSubmit={(event) => {
          event.preventDefault();
          if (saving) return;
          setSaved(false);
          setSubmitted(true);
          if (Object.values(errors).some(Boolean)) {
            setAttempt((count) => count + 1);
            return;
          }
          setSaving(true);
        }}
      >
        <h3 id="settings-shop" className={sectionHeading}>
          Shop details
        </h3>
        <div className="grid gap-x-5 md:grid-cols-2">
          <Field label="Shop name" error={shown.shopName}>
            <TextInput
              value={shopName}
              onChange={(event) => {
                setSaved(false);
                setShopName(event.target.value);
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
              value={contact}
              onChange={(event) => {
                setSaved(false);
                setContact(event.target.value);
              }}
            />
          </Field>
          <Field
            label="Time zone"
            help="Sets when the weekly summary arrives"
          >
            <Select
              options={timeZones}
              value={timeZone}
              onValueChange={(zone) => {
                setSaved(false);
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
            value={description}
            onChange={(event) => {
              setSaved(false);
              setDescription(event.target.value);
            }}
          />
        </Field>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <Button type="submit" variant="primary" loading={saving}>
            {saving ? "Saving changes" : "Save changes"}
          </Button>
          <p role="status" className="text-base font-bold text-timetable-grey">
            {saved ? "Saved. It is a demo, so nothing left this page." : ""}
          </p>
        </div>
      </form>

      <section
        aria-labelledby="settings-delete"
        className="grid justify-items-start gap-5 border-t-2 border-disabled-fill pt-8"
      >
        <div className="grid gap-1">
          <h3 id="settings-delete" className={sectionHeading}>
            Delete the shop
          </h3>
          <p className={`max-w-[34rem] ${sectionHelp}`}>
            Deletes every product, order and customer record. It cannot be
            undone.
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
            setDeleted(false);
          }}
        />
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <Button
            variant="destructive"
            loading={deleting}
            onClick={() => {
              if (deleting) return;
              setAskedToDelete(true);
              setDeleted(false);
              if (understood) setDeleting(true);
            }}
          >
            {deleting ? "Deleting shop" : "Delete shop"}
          </Button>
          <p role="status" className="text-base font-bold text-timetable-grey">
            {deleted ? "It is a demo, so nothing was deleted." : ""}
          </p>
        </div>
      </section>
    </div>
  );
}
