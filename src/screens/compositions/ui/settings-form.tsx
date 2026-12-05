"use client";

import { DeleteShop } from "./delete-shop";
import { NotificationSwitches } from "./notification-switches";
import { ShopDetailsForm } from "./shop-details-form";

export default function SettingsForm() {
  return (
    <div className="grid gap-12">
      <NotificationSwitches />
      <ShopDetailsForm />
      <DeleteShop />
    </div>
  );
}
