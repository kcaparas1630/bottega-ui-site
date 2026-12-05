import { isEmail } from "@/shared/forms";

export const descriptionLimit = 160;

export const timeZones = [
  { value: "Europe/London", label: "London" },
  { value: "Europe/Lisbon", label: "Lisbon" },
  { value: "Europe/Madrid", label: "Madrid" },
  { value: "Europe/Berlin", label: "Berlin" },
];

export const notifications = [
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

export type NotificationKey = (typeof notifications)[number]["key"];

export type ShopDetails = {
  shopName: string;
  contact: string;
  description: string;
};

export const firstShopDetails: ShopDetails = {
  shopName: "Example Stationery",
  contact: "hello@example.com",
  description:
    "Notebooks, pens and folders, packed by hand and posted from Bristol.",
};

export function shopDetailsProblems(details: ShopDetails) {
  return {
    shopName: details.shopName.trim()
      ? undefined
      : "Add the name customers see",
    contact: isEmail(details.contact)
      ? undefined
      : "Add the full address, like name@example.com",
    description:
      details.description.length > descriptionLimit
        ? `Keep it to ${String(descriptionLimit)} characters`
        : undefined,
  };
}
