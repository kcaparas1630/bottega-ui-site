import {
  deliveryProblems,
  firstCart,
  firstDelivery,
  orderTotals,
  price,
} from "../checkout-order";
import { hasProblems } from "../has-problems";

test("writes pence as pounds", () => {
  expect(price(2400)).toBe("£24.00");
  expect(price(495)).toBe("£4.95");
});

test("adds the items, the delivery speed and gift wrap", () => {
  expect(orderTotals(firstCart, "standard", [])).toEqual({
    items: 3625,
    speed: 0,
    gift: 0,
    total: 3625,
  });
  expect(orderTotals(firstCart, "express", ["wrap", "receipt"])).toEqual({
    items: 3625,
    speed: 495,
    gift: 250,
    total: 4370,
  });
});

test("the first delivery still needs a city and a postcode", () => {
  const problems = deliveryProblems(firstDelivery);

  expect(problems.name).toBeUndefined();
  expect(problems.email).toBeUndefined();
  expect(problems.city).toBe("Choose the city we deliver to");
  expect(problems.postcode).toBe("Add a full postcode, like BS1 4ND");
  expect(hasProblems(problems)).toBe(true);
});

test("a complete delivery has no problems", () => {
  const problems = deliveryProblems({
    ...firstDelivery,
    city: "Bristol",
    postcode: "BS1 4ND",
  });

  expect(hasProblems(problems)).toBe(false);
});

test("a blank name or address is a problem", () => {
  const problems = deliveryProblems({
    ...firstDelivery,
    name: "  ",
    address: "",
  });

  expect(problems.name).toBe("Add the name for the parcel");
  expect(problems.address).toBe("Add the street and house number");
});
