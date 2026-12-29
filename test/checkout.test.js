import assert from "node:assert/strict";
import { test } from "node:test";
import { checkout } from "../src/checkout.js";
import { products } from "./helpers/db.js";

const cart = (product, quantity) => [{ ...products[product], quantity }];

test("adds shipping to a small order", () => {
  assert.equal(checkout(cart("mug", 2)).total, 3000);
});

test("large orders ship for free", () => {
  assert.equal(checkout(cart("lamp", 2)).shipping, 0);
});

test("a discount code does not make shipping cheaper", () => {
  assert.deepEqual(checkout(cart("mug", 2), "WELCOME10"), { items: 2400, discount: 240, shipping: 600, total: 2760 });
});
