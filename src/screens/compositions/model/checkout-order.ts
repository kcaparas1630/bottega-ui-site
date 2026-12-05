import { isEmail } from "@/shared/forms";
import { isUkPostcode } from "./is-uk-postcode";

export const checkoutSteps = ["Cart", "Delivery", "Payment"] as const;

export type Item = { id: string; title: string; detail: string; pence: number };

export const firstCart: readonly Item[] = [
  {
    id: "notebook",
    title: "Dot grid notebook",
    detail: "A5, 120 pages, quantity 2",
    pence: 2400,
  },
  {
    id: "pen",
    title: "Fineliner, black",
    detail: "0.4mm, quantity 1",
    pence: 350,
  },
  {
    id: "folder",
    title: "Card folder",
    detail: "Recycled board, quantity 1",
    pence: 875,
  },
];

export const speeds = [
  {
    value: "standard",
    name: "Standard",
    label: "Standard, free",
    help: "Three to five working days",
    pence: 0,
  },
  {
    value: "express",
    name: "Express",
    label: "Express, £4.95",
    help: "Next working day if ordered by 2pm",
    pence: 495,
  },
  {
    value: "locker",
    name: "Locker",
    label: "Collect from a locker, £1.50",
    help: "We email the locker code on the day",
    pence: 150,
  },
] as const;

export type Speed = (typeof speeds)[number]["value"];

const giftWrapPence = 250;

export const cities = [
  { value: "Bristol", label: "Bristol" },
  { value: "Leeds", label: "Leeds" },
  { value: "Manchester", label: "Manchester" },
];

export type Delivery = {
  name: string;
  email: string;
  address: string;
  city: string | null;
  postcode: string;
};

export const firstDelivery: Delivery = {
  name: "Sam Example",
  email: "sam@example.com",
  address: "1 Example Street",
  city: null,
  postcode: "",
};

export type DeliveryProblems = Record<keyof Delivery, string | undefined>;

export function price(pence: number) {
  return `£${(pence / 100).toFixed(2)}`;
}

export function speedOf(value: string) {
  return speeds.find((option) => option.value === value);
}

export function orderTotals(
  cart: readonly Item[],
  speed: Speed,
  gifts: readonly string[],
) {
  const items = cart.reduce((sum, item) => sum + item.pence, 0);
  const speedPence = speedOf(speed)?.pence ?? 0;
  const gift = gifts.includes("wrap") ? giftWrapPence : 0;

  return { items, speed: speedPence, gift, total: items + speedPence + gift };
}

export function deliveryProblems(delivery: Delivery): DeliveryProblems {
  return {
    name: delivery.name.trim() ? undefined : "Add the name for the parcel",
    email: isEmail(delivery.email)
      ? undefined
      : "Add the full address, like name@example.com",
    address: delivery.address.trim()
      ? undefined
      : "Add the street and house number",
    city: delivery.city ? undefined : "Choose the city we deliver to",
    postcode: isUkPostcode(delivery.postcode)
      ? undefined
      : "Add a full postcode, like BS1 4ND",
  };
}
