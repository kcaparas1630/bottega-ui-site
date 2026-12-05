"use client";

import {
  Button,
  Checkbox,
  CheckboxGroup,
  Field,
  List,
  ListRow,
  Radio,
  RadioGroup,
  Select,
  Stepper,
  Switch,
  Textarea,
  TextInput,
} from "bottega-ui";
import type { ReactNode } from "react";
import { usePretendWork } from "@/shared/pretend-work";

const payingTakes = 1600;

const timeZones = [
  { value: "Europe/London", label: "London" },
  { value: "Europe/Madrid", label: "Madrid" },
  { value: "America/New_York", label: "New York" },
];

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid content-start gap-6 rounded-panel border-2 border-sign-ink bg-panel-white p-5 md:p-6">
      <h3 className="text-xl font-extrabold tracking-[-0.02em]">{title}</h3>
      {children}
    </section>
  );
}

function OrderCard() {
  const paying = usePretendWork(payingTakes);

  return (
    <Card title="Your order">
      <Stepper
        steps={["Basket", "Delivery", "Payment", "Done"]}
        current={2}
        label="Order progress"
      />
      <List label="Order summary" empty="Your basket is empty.">
        <ListRow title="Linen apron" detail="Ink, size M" value="£38.00" />
        <ListRow title="Brass pen" value="£24.00" />
        <ListRow title="Total" value="£62.00" />
      </List>
      <div className="flex flex-wrap gap-3">
        <Button>Edit basket</Button>
        <Button
          variant="primary"
          forward={!paying.working}
          loading={paying.working}
          onClick={paying.start}
        >
          {paying.working ? "Paying" : "Pay £62.00"}
        </Button>
      </div>
    </Card>
  );
}

function AccountCard() {
  return (
    <Card title="Account">
      <Field label="Name" help="As it appears on your receipts">
        <TextInput defaultValue="Ada Lovelace" />
      </Field>
      <Field label="Time zone" help="For delivery windows">
        <Select options={timeZones} defaultValue="Europe/London" />
      </Field>
      <div className="grid gap-1">
        <Switch label="Order updates by email" defaultChecked />
        <Switch label="Monthly newsletter" />
      </div>
    </Card>
  );
}

function FeedbackCard() {
  return (
    <Card title="Feedback">
      <Field label="What could be better?" help="Up to 140 characters">
        <Textarea characterLimit={140} defaultValue="The pen arrived fast." />
      </Field>
      <CheckboxGroup legend="You can contact me by" defaultValue={["email"]}>
        <Checkbox value="email" label="Email" />
        <Checkbox value="phone" label="Phone" />
      </CheckboxGroup>
    </Card>
  );
}

function DeleteAccountCard() {
  return (
    <Card title="Delete account">
      <p className="text-base leading-relaxed text-timetable-grey">
        This removes your orders and addresses. It cannot be undone.
      </p>
      <RadioGroup legend="Your data" defaultValue="download">
        <Radio value="download" label="Download a copy first" />
        <Radio value="discard" label="Discard it" />
      </RadioGroup>
      <div className="flex flex-wrap gap-3">
        <Button>Keep my account</Button>
        <Button variant="destructive">Delete account</Button>
      </div>
    </Card>
  );
}

export function ComponentsPreview() {
  return (
    <div className="grid items-start gap-5 xl:grid-cols-2">
      <OrderCard />
      <AccountCard />
      <FeedbackCard />
      <DeleteAccountCard />
    </div>
  );
}
