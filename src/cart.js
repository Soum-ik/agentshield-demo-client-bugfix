import { z } from "zod";

const Cart = z.array(z.object({ sku: z.string().min(1), price: z.int().nonnegative(), quantity: z.int().positive() })).min(1);

/** The price of all items, in cents. */
export function subtotal(cart) {
  return Cart.parse(cart).reduce((sum, { price, quantity }) => sum + price * quantity, 0);
}
