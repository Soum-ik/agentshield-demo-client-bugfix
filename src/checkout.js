import { subtotal } from "./cart.js";

const CODES = { WELCOME10: 0.1, SPRING25: 0.25 };
const FREE_SHIPPING_FROM = 10000;
const SHIPPING = 600;

export function checkout(cart, code) {
  const items = subtotal(cart);
  const shipping = items >= FREE_SHIPPING_FROM ? 0 : SHIPPING;
  const discount = Math.round((items + shipping) * (CODES[code] ?? 0));
  return { items, discount, shipping, total: items + shipping - discount };
}
