export type Order = { email: string; city: string; postcode: string };

export type CheckoutProperties = {
  order: Order;
  onChange: (order: Order) => void;
  /** True once the visitor has flipped the switch, so the look settles in. */
  afterFlip: boolean;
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
