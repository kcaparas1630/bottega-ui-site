import { descriptionLimit, shopDetailsProblems } from "../shop-settings";

const details = {
  shopName: "Example Stationery",
  contact: "hello@example.com",
  description: "Notebooks and pens.",
};

test("good details have no problems", () => {
  expect(shopDetailsProblems(details)).toEqual({
    shopName: undefined,
    contact: undefined,
    description: undefined,
  });
});

test("a description past the limit is a problem", () => {
  const problems = shopDetailsProblems({
    ...details,
    description: "x".repeat(descriptionLimit + 1),
  });

  expect(problems.description).toBe("Keep it to 160 characters");
});

test("a blank name and a half address are problems", () => {
  const problems = shopDetailsProblems({
    ...details,
    shopName: " ",
    contact: "hello@",
  });

  expect(problems.shopName).toBe("Add the name customers see");
  expect(problems.contact).toBe("Add the full address, like name@example.com");
});
