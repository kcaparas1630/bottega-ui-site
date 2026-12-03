export type Order = { email: string; city: string; postcode: string };

export type CheckoutSkinProperties = {
  order: Order;
  onChange: (order: Order) => void;
  flipped: boolean;
};

export const cities = [
  { value: "Madrid", label: "Madrid" },
  { value: "Sevilla", label: "Sevilla" },
  { value: "Valencia", label: "Valencia" },
];

export const firstOrder: Order = {
  email: "maria@example.com",
  city: "Sevilla",
  postcode: "41001",
};

export function isEmail(value: string) {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value.trim());
}
